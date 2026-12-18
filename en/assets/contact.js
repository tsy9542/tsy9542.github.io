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

// The count is plain text. Only the adjacent information button owns a tooltip.
const info = document.querySelector('.visit-info')
if (info) {
  const help = info.parentElement
  const tip = document.getElementById('visit-tip')
  function position() {
    if (tip.hidden) return
    const rect = info.getBoundingClientRect()
    const center = rect.left + rect.width / 2
    const left = Math.max(12, Math.min(center - tip.offsetWidth / 2, document.documentElement.clientWidth - tip.offsetWidth - 12))
    tip.style.left = (left - rect.left) + 'px'
    tip.style.setProperty('--point', (center - left) + 'px')
    tip.classList.toggle('below',rect.top < tip.offsetHeight + 12)
  }
  function openTip() {tip.hidden = false; position()}
  function hideTip() {tip.hidden = true}
  help.addEventListener('pointerenter', e => {if (e.pointerType === 'mouse') openTip()})
  help.addEventListener('pointerleave', e => {if (e.pointerType === 'mouse') hideTip()})
  info.addEventListener('focus', () => {if (info.matches(':focus-visible')) openTip()})
  info.addEventListener('blur', hideTip)
  info.addEventListener('click', e => {
    if (e.pointerType === 'touch' && !tip.hidden) hideTip()
    else openTip()
  })
  document.addEventListener('pointerdown', e => {if (!help.contains(e.target)) hideTip()})
  document.addEventListener('keydown', e => {if (e.key === 'Escape') hideTip()})
  window.addEventListener('resize', position)
}

const panel = document.querySelector('#traffic-settings')
if (panel && location.origin === 'https://tsy9542.github.io') {
  const api = 'https://tsy-personal-site.aptmarmot.chatgpt.site/api/audience'
  const output = document.querySelector('#visit-total')
  const opener = document.querySelector('.privacy-open')
  const more = panel.querySelector('.privacy-more')
  const details = panel.querySelector('#privacy-details')
  const actions = panel.querySelector('.privacy-actions')
  const setting = 'tsy-stats-consent-v1'
  const identity = 'tsy-visitor-v2'
  const legacyOff = 'tsy-observe-off'
  const seen = 'tsy-stats-notice-v1'
  const lifetime = 180 * 86400000
  const blocked = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'
  const direct = () => location.hash === '#traffic-settings'
  const visible = () => !document.hidden && !document.prerendering
  const locked = fn => navigator.locks ? navigator.locks.request('tsy-audience',fn) : Promise.resolve().then(fn)
  let unavailable = false
  let current = null
  let busy = false

  function get(key) {
    try {return localStorage.getItem(key)} catch {unavailable = true; return null}
  }
  function choice() {
    // Only an explicit, unexpired opt-in counts. An existing ID is not permission.
    if (unavailable || blocked()) return null
    const raw = get(setting)
    const off = get(legacyOff)
    if (!raw) return off ? 'no' : null
    const [value,until] = raw.split(':')
    if (!Number.isSafeInteger(+until) || +until <= Date.now()) return null
    if (value === 'no' || off) return 'no'
    return value === 'yes' && !unavailable ? 'yes' : null
  }

  // GET reads an aggregate, independently of consent. It has no visitor payload.
  async function send(body) {
    try {
      const res = await fetch(api, {
        method:body ? 'POST' : 'GET', body, keepalive:true, credentials:'omit',
        referrerPolicy:'no-referrer', cache:'no-store', signal:AbortSignal.timeout(8500)
      })
      const {total} = await res.json()
      if (!res.ok || !Number.isSafeInteger(total) || total < 0) return false
      output.textContent = total.toLocaleString(document.documentElement.lang)
      return true
    } catch {return false}
  }
  if ('IntersectionObserver' in window) {
    const counter = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return
      counter.disconnect()
      if (output.textContent === '—') send()
    })
    counter.observe(output)
  } else send()

  function stop() {
    current?.controller.abort()
    current = null
  }

  // Retain a pending deletion only until acknowledged. Never use it for views.
  async function remove() {
    if (!get(legacyOff)) return true
    const id = get(identity)
    if (id && /^[a-f0-9]{32}$/.test(id) && !await send('remove '+id)) return false
    if (get(identity) === id && get(legacyOff)) localStorage.removeItem(identity)
    return true
  }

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
  function measure(id, signal) {
    const page=location.pathname.replace(/index\.html$/,'')
    if(!/^\/(?:en\/)?(?:(?:finance|rss)\/|(?:blog|projects)\/(?:[a-z0-9_-]{1,120}\/)?|)$/.test(page))return send()
    const key=crypto.randomUUID().replaceAll('-','').slice(0,16)
    let shown=performance.now(),ms=0,mask=0,previous='',ready=false,pending=false
    function active(){
      return !signal.aborted && choice() === 'yes' && get(identity) === id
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
    document.addEventListener('visibilitychange',()=>document.hidden?hide():show(),{signal})
    window.addEventListener('pagehide',hide,{signal})
    window.addEventListener('pageshow',show,{signal})
    function contact(e){
      if(!e.isTrusted || (e.type==='auxclick'&&e.button!==1))return
      const target=e.target.closest('#contact a, #contact .copy-address')
      if(!target)return
      const bit=target.matches('.copy-address')?4:target.protocol==='mailto:'?1:target.hostname==='www.linkedin.com'?2:0
      if(bit){mask|=bit;flush()}
    }
    document.addEventListener('click',contact,{capture:true,signal})
    document.addEventListener('auxclick',contact,{capture:true,signal})
    // A checkpoint limits loss when mobile browsers close without pagehide.
    const checkpoint=setTimeout(()=>{if(!document.hidden)flush()},15000)
    signal.addEventListener('abort',()=>clearTimeout(checkpoint),{once:true})
    return send('view '+id+' '+key+' '+channel()+' '+page).then(ok=>{
      if (!active()) return
      ready=ok
      if(!ok)return send()
      if(pending)flush()
    })
  }
  function sync() {
    if (choice() !== 'yes' || current?.id !== get(identity)) stop()
    if (!visible() || current || direct() || navigator.webdriver || choice() !== 'yes') return
    locked(async () => {
      if (!visible() || current || direct() || choice() !== 'yes') return
      let id = get(identity)
      if (!id || !/^[a-f0-9]{32}$/.test(id)) {
        id = crypto.randomUUID().replaceAll('-','')
        localStorage.setItem(identity,id)
      }
      if (choice() !== 'yes' || get(identity) !== id) return
      current = {id, controller:new AbortController()}
      await measure(id,current.controller.signal)
    }).catch(storageError)
  }

  function describe() {
    const selected = choice()
    const pending = get(legacyOff) && get(identity)
    const status = unavailable ? 'unavailable' : pending ? 'pending' : blocked() ? 'signal' : selected
    for (const message of panel.querySelectorAll('[data-message]')) {
      message.hidden = message.dataset.message !== status
    }
    actions.hidden = unavailable || (blocked() && !get(identity))
    for (const btn of actions.querySelectorAll('button')) {
      btn.disabled = busy || (btn.dataset.stats === 'yes' && blocked())
      btn.setAttribute('aria-pressed',String(selected === btn.dataset.stats))
    }
  }
  function storageError() {
    unavailable = true
    stop()
    describe()
  }
  function expand(show) {
    details.hidden = !show
    more.setAttribute('aria-expanded',String(show))
  }
  function openPanel(atFooter) {
    document.body.classList.toggle('has-privacy-notice',!atFooter)
    if (atFooter) document.querySelector('#contact').after(panel)
    else document.querySelector('#main').before(panel)
    opener.setAttribute('aria-expanded',String(atFooter))
    expand(false)
    describe()
    panel.hidden = false
    if (atFooter) {
      more.focus({preventScroll:true})
      panel.scrollIntoView({block:'nearest'})
    }
  }
  function closePanel() {
    const footer = opener.getAttribute('aria-expanded') === 'true'
    document.body.classList.remove('has-privacy-notice')
    panel.hidden = true
    opener.setAttribute('aria-expanded','false')
    if (direct()) history.replaceState(null,'',location.pathname+location.search+'#contact')
    if (footer) opener.focus({preventScroll:true})
  }
  opener.hidden = false
  opener.addEventListener('click', () => {
    if (opener.getAttribute('aria-expanded') === 'true') closePanel()
    else openPanel(true)
  })
  more.addEventListener('click', () => {
    expand(details.hidden)
    if (!details.hidden && opener.getAttribute('aria-expanded') === 'true') {
      panel.scrollIntoView({block:'nearest'})
    }
  })
  panel.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (details.hidden) closePanel()
      else {expand(false); more.focus()}
    }
  })

  actions.addEventListener('click',async e => {
    const answer = e.target.closest('[data-stats]')?.dataset.stats
    if (busy || !answer || unavailable || (answer === 'yes' && blocked())) return
    busy = true
    try {
      if (answer === 'no') {
        // Stop immediately, even if a previous view request is still in flight.
        stop()
        localStorage.setItem(legacyOff,'1')
        localStorage.setItem(setting,'no:' + (Date.now()+lifetime))
        if (get(identity)) {
          describe()
          if (!await locked(remove)) return
        }
      } else {
        // A pending removal must never reactivate the identifier being deleted.
        if (get(legacyOff) && get(identity)) {
          describe()
          if (!await locked(remove)) return
        }
        localStorage.setItem(setting,'yes:' + (Date.now()+lifetime))
        localStorage.removeItem(legacyOff)
      }
      closePanel()
      sync()
    } catch {storageError()}
    finally {busy = false; describe()}
  })

  function start() {
    if (!visible()) return
    document.removeEventListener('visibilitychange',start)
    document.removeEventListener('prerenderingchange',start)
    const selected = choice()
    if (direct()) openPanel(true)
    else if (!selected && !blocked() && !unavailable) {
      // A non-identifying tab flag suppresses repeat prompts when left unanswered.
      try {
        if (!sessionStorage.getItem(seen)) {
          openPanel(false)
          sessionStorage.setItem(seen,'1')
        }
      } catch {openPanel(false)}
    }
    if (get(legacyOff) && get(identity)) locked(remove).then(describe).catch(storageError)
    sync()
    window.addEventListener('pageshow',sync)
    document.addEventListener('visibilitychange',sync)
  }
  window.addEventListener('hashchange',()=>{if (direct()) openPanel(true)})
  window.addEventListener('storage',e=>{
    if (![setting,identity,legacyOff,null].includes(e.key)) return
    sync()
    if (!panel.hidden && choice() && opener.getAttribute('aria-expanded') === 'false') closePanel()
    describe()
  })
  document.addEventListener('visibilitychange',start)
  document.addEventListener('prerenderingchange',start)
  start()
}
