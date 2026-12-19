"""Run python tools/test_refresh.py after building the local Rust collector.

Set AJI_COLLECTOR to use a different trusted executable. No external services.
"""
import hashlib
import json
import os
from datetime import datetime, timedelta, timezone
from pathlib import Path
import tempfile
import unittest

try:
    from . import refresh
except ImportError:
    import refresh


def binary():
    base = Path(__file__).resolve().parents[1] / "collector"
    executable = "aji-collector.exe" if os.name == "nt" else "aji-collector"
    if os.getenv("AJI_COLLECTOR"):
        return Path(os.environ["AJI_COLLECTOR"])
    for directory in ("target/release", "target/debug", ".tmp/target/debug"):
        path = base / directory / executable
        if path.is_file():
            return path
    raise RuntimeError("Build collector/ first or set AJI_COLLECTOR")


def day(offset=0):
    return (datetime.now(timezone.utc).date() + timedelta(days=offset)).isoformat()


def venue(index, **fields):
    ref = f"node/{index}"
    record = dict(
        id=ref, source=refresh.OSM + ref, name="試驗店", country="TW", city="台北市",
        district="大安區", street="信義路", lat=25.04, lon=121.53, kind="cafe",
        cuisine="coffee", address="", tags=["咖啡"], web="", phone="", hours="",
        checked=day(-1), edited=day(-5),
    )
    record.update(fields)
    return record


CENTER = ["TW", "台北市", 25.04, 121.53, "Asia/Taipei", "Taipei"]


class PublicationTests(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.TemporaryDirectory()
        self.addCleanup(self.root.cleanup)
        self.folder = Path(self.root.name)
        self.collector = binary()

    def stage(self, rows, name="stage", previous=None, centers=None, closed=None, hold=None):
        cmd = ["--scope", "tw", "--collector", str(self.collector), "--out", str(self.folder / name)]
        for label, values in [("places", rows), ("centers", centers if centers is not None else [CENTER]),
                              ("closed", closed), ("hold", hold)]:
            if values is not None:
                f = self.folder / (label + ".json")
                f.write_bytes(refresh.encode(values))
                cmd.extend(["--" + label, str(f)])
        if previous:
            cmd.extend(["--previous", str(self.folder / previous)])
        return refresh.cli(cmd)

    def test_deterministic_membership_diff_and_no_private_db(self):
        rows = [venue(i) for i in range(1, 21)]
        first = self.stage(rows, "old")
        again = self.stage(rows[::-1], "again")
        self.assertEqual(first, again)
        self.assertEqual({x.name for x in (self.folder / "old").iterdir()}, {"tw.json", "tw-00.bin"})
        rows[0]["hours"] = "24/7"
        rows[1]["checked"] = day()
        rows.pop()
        rows.append(venue(21))
        manifest = self.stage(rows, previous="old", closed=["node/3", "way/2"], hold=["node/4"])
        s = manifest["summary"]
        self.assertEqual((s["added"], s["removed"], s["changed"], s["unchanged"]), (1, 3, 1, 16))
        self.assertEqual((s["removedClosed"], s["removedHeld"], s["missing"]), (1, 1, 1))
        self.assertEqual((s["explicitClosed"], s["held"], s["unknownHours"]), (2, 1, 17))
        self.assertEqual(s["byObject"], {"node": 18})
        self.assertEqual(manifest["checked"], day(-1))
        self.assertEqual(manifest["latest"], day())
        result = list(refresh.part_rows(self.folder / "stage", "tw", manifest))
        self.assertEqual(len(result), 18)
        self.assertEqual({(p["street"], p["district"]) for p in result}, {("信義路", "大安區")})
        self.assertNotIn("node/3", [p["id"] for p in result])
        self.assertNotIn("node/4", [p["id"] for p in result])

    def test_invalid_data_fails_before_publication(self):
        for batch in (
            [venue(1), venue(1)], [venue(2, country="JP")], [venue(3, longitude=1)],
            [venue(4, lat=0)], [venue(5, city="台中市")], [venue(6, checked=day(-31))],
            [venue(7, checked=day(1))], [venue(8, source="https://example.org")],
            [venue(9, web="https://example.org")], [venue(10, street="<invalid>")],
            [venue(11, district="\u202e")], [venue(12, checked=day(-10))], [],
        ):
            with self.subTest(batch=batch), self.assertRaises(ValueError):
                self.stage(batch)
        with self.assertRaises(ValueError):
            self.stage([venue(1)], centers=[CENTER, CENTER])
        with self.assertRaises(ValueError):
            self.stage([venue(1)], hold=["../1"])
        self.assertFalse(list((self.folder / "stage").glob("*")))

    def test_loss_regression_and_wrong_digest_fail_closed(self):
        rows = [venue(i) for i in range(1, 12)]
        self.stage(rows, "old")
        with self.assertRaisesRegex(ValueError, "shrank"):
            self.stage(rows[:4], previous="old")
        with self.assertRaisesRegex(ValueError, "backwards"):
            self.stage([venue(1, checked=day(-2)), *rows[1:]], previous="old")
        f = self.folder / "old" / "tw-00.bin"
        data = f.read_bytes()
        f.write_bytes(data[:-1] + bytes([data[-1] ^ 1]))
        with self.assertRaisesRegex(ValueError, "hash mismatch"):
            self.stage(rows, previous="old")
        self.assertFalse(list((self.folder / "stage").glob("*")))

    def test_legacy_shards_city_rename_and_safe_paths(self):
        old = self.folder / "old"
        old.mkdir()
        (old / "shards.json").write_bytes(refresh.encode(["places-00"]))
        (old / "places-00.json").write_bytes(refresh.encode([venue(1, city="台北")]))
        self.assertEqual(self.stage([venue(1)], previous="old")["summary"]["previous"], 1)
        (old / "shards.json").write_bytes(refresh.encode(["../places-00"]))
        with self.assertRaisesRegex(ValueError, "unsafe"):
            self.stage([venue(1)], name="bad", previous="old")

    def test_large_scope_multiple_rust_transactions_and_compressed_parts(self):
        rows = [venue(i, name=hashlib.sha256(str(i).encode()).hexdigest()) for i in range(1, 10003)]
        manifest = self.stage(rows)
        parts = manifest["parts"]
        self.assertGreaterEqual(len(parts), 2)
        self.assertEqual(sum(p["count"] for p in parts), len(rows))
        for p in parts:
            self.assertLessEqual(p["bytes"], 500 * 1024)
            self.assertLess(p["rawBytes"], 7_000_000)
            self.assertTrue(p["file"].startswith("tw-"))
        self.assertEqual(json.loads((self.folder / "stage" / "tw.json").read_bytes()), manifest)


if __name__ == "__main__":
    unittest.main()
