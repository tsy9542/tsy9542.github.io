// 3D 場景載不起來時顯示說明。場景開始後的零星錯誤（例如瀏覽器外掛造成的）不會觸發。
(() => {
  let started = false;
  addEventListener('cabin:ready', () => { started = true; }, {once: true});
  const show = () => { const e = document.getElementById('sorry'); if (e) e.hidden = false; };
  addEventListener('error', e => {
    if (started) return;
    const own = e.target === window ? !e.filename || e.filename.startsWith(location.origin) : e.target?.tagName === 'SCRIPT';
    if (own) show();
  }, true);
  addEventListener('unhandledrejection', () => { if (!started) show(); });
})();
