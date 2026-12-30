// An ad opt-out is independent of analytics. Neither switch grants consent to Google.
const offKey = 'seren-no-google-ads'
export function preference() {
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return 'signal'
  try {
    if (localStorage.getItem(offKey)) return 'off'
    if (localStorage.getItem('tsy-observe-off') ||
        localStorage.getItem('tsy-stats-consent-v1')?.split(':')[0] === 'no') return 'stats'
  } catch { return 'unavailable' }
  return 'default'
}

const messages = {
  signal: ['已依瀏覽器的隱私訊號停用廣告。', 'Your browser privacy signal blocks ads.'],
  off: ['已停用本站的 Google 廣告。','Google ads are off on this site.'],
  stats: ['已依訪客統計設定停用廣告。','Ads are off because you disabled visitor statistics.'],
  unavailable: ['無法存取本機偏好，已略過廣告。','Local preferences are unavailable. Ads are skipped.'],
  default: ['目前使用預設設定，依適用的同意選擇顯示廣告。','Default settings apply, subject to your consent choices.']
}
function render(state = preference()) {
  for (const button of document.querySelectorAll('[data-choice]')) {
    const en = button.closest('main').lang === 'en'
    button.previousElementSibling.textContent = messages[state][Number(en)]
    button.hidden = !['off','default'].includes(state)
    button.textContent = state === 'off'
      ? (en ? 'Restore default ad settings' : '恢復預設廣告設定')
      : (en ? 'Disable Google ads on this site' : '停用本站的 Google 廣告')
    button.onclick = () => {
      try {
        if (preference() === 'off') localStorage.removeItem(offKey)
        else localStorage.setItem(offKey,'1')
        render()
      } catch { render('unavailable') }
    }
  }
}
if (document.querySelector('main [data-choice]')) {
  render()
  addEventListener('storage',()=>render())
  addEventListener('pageshow',()=>render())
}
