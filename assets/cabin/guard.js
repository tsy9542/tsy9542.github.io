// 3D 場景載不起來時顯示說明，5 秒後收起。場景開始後的零星錯誤（例如瀏覽器外掛造成的）不會觸發。
(() => {
  let started = false, timer = 0, lead = '';
  const $ = id => document.getElementById(id);
  const hide = () => {
    clearTimeout(timer); const box = $('sorry'), p = $('lead'); if (box) box.hidden = true;
    if (!started && p) { lead ||= p.textContent; p.textContent = p.dataset.fail; }   // 真的看不到 3D 時，標題下留一句說明
  };
  const show = () => { const box = $('sorry'); if (!box) return; box.hidden = false; clearTimeout(timer); timer = setTimeout(hide, 5000); };
  addEventListener('cabin:ready', () => { started = true; hide(); if (lead) $('lead').textContent = lead; }, {once: true});
  addEventListener('cabin:fail', show);
  addEventListener('error', e => {
    if (started) return;
    const own = e.target === window ? !e.filename || e.filename.startsWith(location.origin) : e.target?.tagName === 'SCRIPT';
    if (own) show();
  }, true);
  addEventListener('unhandledrejection', () => { if (!started) show(); });
})();
