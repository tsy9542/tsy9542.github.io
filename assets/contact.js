// Keep both mail links usable even with JavaScript or clipboard access disabled.
const button = document.querySelector('.copy-address')
if (button) {
  const link = document.querySelector('.contact-address a')
  const feedback = document.querySelector('.copy-result')
  let reset
  button.hidden = false
  button.addEventListener('click', async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(link.textContent.trim())
      feedback.textContent = '信箱已複製'
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(link)
      selection?.removeAllRanges()
      selection?.addRange(range)
      feedback.textContent = '請手動複製信箱'
    }
    reset = setTimeout(() => { feedback.textContent = '' }, 3500)
  })
}

// Only the GitHub Pages site counts visible page loads. The analytics host,
// tooling previews and the direct link to settings never record a visit.
const stats = document.querySelector('#traffic-settings')
if (stats) {
  const api = 'https://tsy-personal-site.aptmarmot.chatgpt.site/api/audience'
  const output = document.querySelector('#visit-total')
  const status = stats.querySelector('.traffic-state')
  const toggle = stats.querySelector('.traffic-toggle')
  const opted = 'tsy-observe-off'
  const identity = 'tsy-visitor-v2'
  const privacySignal = navigator.globalPrivacyControl || navigator.doNotTrack === '1'
  const live = location.origin === 'https://tsy9542.github.io'
  const direct = () => location.hash === '#traffic-settings'
  const locked = fn => navigator.locks ? navigator.locks.request('tsy-audience',fn) : fn()
  let available = true
  try {
    localStorage.setItem('tsy-test','1')
    localStorage.removeItem('tsy-test')
  } catch { available = false }

  function describe() {
    toggle.hidden = !available
    if (!available) {
      status.textContent = '瀏覽器未開放儲存，這次不計入。'
      return
    }
    const off = localStorage.getItem(opted)
    const pending = off && localStorage.getItem(identity)
    status.textContent = pending ? '已停止計入。先前的紀錄尚未移除，請再試一次。' :
      off ? '已排除這個瀏覽器。' : privacySignal ? '依瀏覽器隱私設定，這次不計入。' :
      '這個瀏覽器尚未排除。'
    toggle.textContent = pending ? '重試移除紀錄' : off ? '恢復計入' : '排除這個瀏覽器'
  }
  function settings() {
    describe()
    if (!stats.open) stats.showModal()
  }
  document.querySelector('.contact-rail .visits').addEventListener('click',settings)
  window.addEventListener('hashchange',()=>{if (direct()) settings()})
  stats.addEventListener('close',()=>{
    if(direct()) history.replaceState(null,'',location.pathname+location.search+'#contact')
  })
  window.addEventListener('storage',e=>{if(stats.open && [identity,opted,null].includes(e.key)) describe()})
  async function send(body) {
    if(!live) return false
    try {
      const res=await fetch(api,{
        method:body?'POST':'GET',body,credentials:'omit',referrerPolicy:'no-referrer',
        cache:'no-store',signal:AbortSignal.timeout(8500)
      })
      const {total}=await res.json()
      if (!res.ok || !Number.isSafeInteger(total)) return false
      output.textContent=total.toLocaleString('zh-TW')
      return true
    } catch { return false }
  }
  async function remove() {
    const id=localStorage.getItem(identity)
    if (!id || !/^[a-f0-9]{32}$/.test(id) || await send('remove '+id)) localStorage.removeItem(identity)
  }
  toggle.addEventListener('click',async()=>{
    toggle.disabled=true
    status.textContent='正在儲存設定…'
    try {
      await locked(async()=>{
        if(localStorage.getItem(opted) && !localStorage.getItem(identity)) {
          localStorage.removeItem(opted)
        } else {
          localStorage.setItem(opted,'1')
          await remove()
        }
      })
      describe()
    } catch {status.textContent='無法儲存，請檢查瀏覽器設定。'}
    finally {toggle.disabled=false}
  })
  async function observe() {
    if(!live) return
    if(!available || privacySignal || direct() || navigator.webdriver) return send()
    if(localStorage.getItem(opted)) {
      if(localStorage.getItem(identity)) return remove()
      return send()
    }
    let id=localStorage.getItem(identity)
    if (!id || !/^[a-f0-9]{32}$/.test(id)) {
      id=crypto.randomUUID().replaceAll('-','')
      localStorage.setItem(identity,id)
    }
    if (!await send('visit '+id)) await send()
  }
  function visible() {
    if(document.hidden || document.prerendering) return
    document.removeEventListener('visibilitychange',visible)
    document.removeEventListener('prerenderingchange',visible)
    locked(observe).catch(()=>send())
  }
  if(direct()) settings()
  document.addEventListener('visibilitychange',visible)
  document.addEventListener('prerenderingchange',visible)
  visible()
}
