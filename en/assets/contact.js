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
      feedback.textContent = 'Email copied'
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(link)
      selection?.removeAllRanges()
      selection?.addRange(range)
      feedback.textContent = 'Copy the address manually'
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
      status.textContent = 'Storage unavailable, this visit is excluded. '
      return
    }
    const off = localStorage.getItem(opted)
    const pending = off && localStorage.getItem(identity)
    status.textContent = pending ? 'Tracking is off. past records remain, try again. ' :
      off ? 'This browser is excluded. ' : privacySignal ? 'Browser privacy settings apply, this visit is excluded. ' :
      'This browser is included. '
    toggle.textContent = pending ? 'Retry removal' : off ? 'Include again' : 'Exclude this browser'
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
      output.textContent=total.toLocaleString('en-US')
      return true
    } catch { return false }
  }
  async function remove() {
    const id=localStorage.getItem(identity)
    if (!id || !/^[a-f0-9]{32}$/.test(id) || await send('remove '+id)) localStorage.removeItem(identity)
  }
  toggle.addEventListener('click',async()=>{
    toggle.disabled=true
    status.textContent='Saving…'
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
    } catch {status.textContent='Could not save, check browser settings. '}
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
