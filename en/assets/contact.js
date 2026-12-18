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
        method:body?'POST':'GET',body,keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',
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
  // Fixed labels only. Never send a raw referrer, search text or URL parameters.
  function channel() {
    let host
    try { host=new URL(document.referrer).hostname } catch { return 'direct' }
    if(host===location.hostname)return 'internal'
    if(/(^|\.)google\.(com|com\.tw|co\.jp|co\.uk|de|fr|ca|com\.hk)$/.test(host))return 'google'
    for(const [suffix,name] of [['github.com','github'],['linkedin.com','linkedin'],['lnkd.in','linkedin'],['chatgpt.com','chatgpt'],['chat.openai.com','chatgpt'],['bing.com','bing']]){
      if(host===suffix||host.endsWith('.'+suffix))return name
    }
    return 'other'
  }
  function measure(id) {
    const page=location.pathname.replace(/index\.html$/,'')
    if(!/^\/(?:en\/)?(?:(?:finance|rss)\/|(?:blog|projects)\/(?:[a-z0-9_-]{1,120}\/)?|)$/.test(page))return send()
    const key=crypto.randomUUID().replaceAll('-','').slice(0,16)
    let shown=performance.now(),ms=0,mask=0,previous='',ready=false,pending=false
    function active(){
      return !localStorage.getItem(opted)&&localStorage.getItem(identity)===id
    }
    function flush(){
      if(!active())return
      if(!ready){pending=true;return}
      const seconds=Math.min(1800,Math.floor((ms+(shown===null?0:performance.now()-shown))/1000))
      const payload='event '+id+' '+key+' '+seconds+' '+mask
      if(payload===previous)return
      previous=payload
      fetch(api,{method:'POST',body:payload,keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{if(previous===payload)previous=''})
    }
    function hide(){
      if(shown!==null){ms+=performance.now()-shown;shown=null}
      flush()
    }
    function show(){if(shown===null&&!document.hidden)shown=performance.now()}
    document.addEventListener('visibilitychange',()=>document.hidden?hide():show())
    window.addEventListener('pagehide',hide)
    window.addEventListener('pageshow',show)
    function contact(e){
      if(!e.isTrusted || (e.type==='auxclick'&&e.button!==1))return
      const target=e.target.closest('#contact a, #contact .copy-address')
      if(!target)return
      const bit=target.matches('.copy-address')?4:target.protocol==='mailto:'?1:target.hostname==='www.linkedin.com'?2:0
      if(bit){mask|=bit;flush()}
    }
    document.addEventListener('click',contact,true)
    document.addEventListener('auxclick',contact,true)
    // A checkpoint limits loss when mobile browsers close without pagehide.
    setTimeout(()=>{if(!document.hidden)flush()},15000)
    return send('view '+id+' '+key+' '+channel()+' '+page).then(ok=>{
      ready=ok
      if(!ok)return send()
      if(pending)flush()
    })
  }
  async function observe() {
    if(!live) return
    if(!available || privacySignal || direct()) return send()
    if(localStorage.getItem(opted)) {
      if(localStorage.getItem(identity)) return remove()
      return send()
    }
    if(navigator.webdriver)return send("automation")
    let id=localStorage.getItem(identity)
    if (!id || !/^[a-f0-9]{32}$/.test(id)) {
      id=crypto.randomUUID().replaceAll('-','')
      localStorage.setItem(identity,id)
    }
    await measure(id)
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
