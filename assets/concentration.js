// Browser-only research calculator. All figures use user-entered non-negative weights.
export function mountConcentrationTool(root) {
  const input = root.querySelector('[data-weights]');
  const error = root.querySelector('[data-error]');
  const result = root.querySelector('[data-results]');
  const examples = root.querySelector('[data-example]');
  function calculate() {
    const raw = input.value.trim().split(/[\s,，、;；]+/).filter(Boolean);
    const weights = raw.map(Number);
    if (!raw.length || weights.some(x => !Number.isFinite(x) || x < 0) || weights.every(x => x === 0)) {
      error.textContent = '請輸入以逗號分隔的非負數，且至少一個數值大於 0。';
      result.hidden = true;
      return;
    }
    error.textContent = '';
    const total = weights.reduce((a,b) => a+b, 0);
    const shares = weights.map(x => x / total).sort((a,b) => b-a);
    const hhi = shares.reduce((a,p) => a+p*p, 0);
    const entropy = -shares.reduce((a,p) => a+(p ? p*Math.log(p) : 0), 0);
    let cumulative = 0, nakamoto = 0;
    for (const p of shares) { cumulative += p; nakamoto++; if (cumulative > 0.5) break; }
    root.querySelector('[data-hhi]').textContent = hhi.toFixed(4);
    root.querySelector('[data-shannon]').textContent = entropy.toFixed(4);
    root.querySelector('[data-nakamoto]').textContent = nakamoto;
    root.querySelector('[data-effective]').textContent = Math.exp(entropy).toFixed(2);
    root.querySelector('[data-total]').textContent = total.toLocaleString('zh-TW');
    result.hidden = false;
  }
  root.querySelector('[data-calculate]').addEventListener('click', calculate);
  examples.addEventListener('click', () => { input.value = '40, 30, 20, 10'; calculate(); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') calculate(); });
  calculate();
}
