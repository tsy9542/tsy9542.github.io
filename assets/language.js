// Current pages share the pre-paint theme. Old cached documents still own their inline fallback.
if(document.currentScript?.hasAttribute('data-motion-init')){
// Set the theme before the first frame. Storage is optional, so
// privacy settings must not suppress the scenery controls.
window.tsyMotion = (() => {
  const root = document.documentElement
  const system = matchMedia('(prefers-reduced-motion: reduce)')
  const home = document.currentScript.hasAttribute('data-lake')
  const read = key => {
    try { return localStorage.getItem(key) } catch { return null }
  }
  // Retain existing keys so a new site name never resets personal settings.
  const saved = read('tsy-season')
  root.dataset.season = ['spring','summer','autumn','winter','moon','white','off'].includes(saved)
    ? saved : read('tsy-winter') === 'off' ? 'off' : 'moon'
  const preference = read('tsy-motion')
  let mode = ['on','off'].includes(preference) ? preference : 'auto'
  function update(){
    const enabled = mode === 'on' || (mode === 'auto' && !system.matches)
    root.dataset.motion = enabled ? 'on' : 'off'
    window.dispatchEvent(new Event('tsy-motion'))
  }
  function select(value){
    if (!['auto','on','off'].includes(value)) return
    mode = value
    try { localStorage.setItem('tsy-motion', mode) } catch {}
    update()
  }
  // Sync the choice after back/forward cache restores and changes in another tab.
  function restore(){
    const value=read('tsy-motion')
    const next=['on','off'].includes(value)?value:'auto'
    if(mode!==next){mode=next;update()}
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)restore()})
  window.addEventListener('storage',e=>{if(e.key==='tsy-motion'||e.key===null)restore()})
  if(system.addEventListener)system.addEventListener('change',update)
  else system.addListener(update)
  update()
  return {
    get reduced(){ return root.dataset.motion === 'off' },
    get mode(){ return mode },
    select, home
  }
})()
}
// Apply the saved paper palette before any bilingual page paints.
try{document.documentElement.toggleAttribute('data-moon-white',localStorage.getItem('tsy-season')==='white')}catch{}
// The target is a real page even without JS. Keep the current filter, finance tab and content anchors.
(() => {
  const en = document.documentElement.lang === 'en'
  const here = new URL(location.href)
  const key = 'tsy-language'
  // Only the bare home page remembers the choice. Shared deep links keep their explicit language.
  try {
    if (here.pathname === '/' && !here.hash && !here.search &&
        localStorage.getItem(key) === 'en' && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
      location.replace('/en/')
      return
    }
  } catch {}
  document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('.lang-switch')
    if (!link) return
    const dest = new URL(link.href)
    function sync() {
      dest.search = location.search
      // A footer jump can remain in the URL long after scrolling back up.
      const hash = location.hash
      dest.hash = hash === '#contact' || hash === '#traffic-settings' ? '' : hash
      link.href = dest.href
    }
    sync()
    addEventListener('hashchange', sync)
    addEventListener('pageshow', sync)
    link.addEventListener('focus', sync)
    link.addEventListener('pointerdown', sync)
    link.addEventListener('click', e => {
      sync()
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      try { localStorage.setItem(key,en ? 'zh-Hant' : 'en') } catch {}
    })
  })
})()

// Both locales share this early entry point, including newly published notes.
;(() => {
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = '/assets/moonlight.css?v=da3bc002366a5dc6'
  // An unstyled preview must never expand cards during a slow stylesheet load.
  css.id = 'seren-motion-css'
  css.integrity = 'sha384-28Db5cfw73JPW8JuroPwi+fjhJdQn6ouFWERkNlZnyt2pXsEdM0tpkiSA/m2wEXh'
  document.head.append(css)
  const script = document.createElement('script')
  script.type = 'module'
  script.src = '/assets/moonlight.js?v=7f5dbced4949da0b'
  script.integrity = 'sha384-jmB5GlngADhl5scH4ZIaFbrHXM1/Yssi13bw3sSjRdUhbrx5VoXKQeB+VL9RLq3X'
  document.head.append(script)

})()

// Keep navigation native. No snapshots, click delays, or old page overlays.
// Warm only the exact document a fine pointer lingers over.
document.addEventListener('DOMContentLoaded',()=>{
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || navigator.connection?.saveData) return
  const prefetched=new Set()
  for (const link of document.querySelectorAll('.site-header nav a')) {
    if (link.origin!==location.origin || link.pathname===location.pathname) continue
    let timer
    link.addEventListener('pointerenter',e=>{
      if (e.pointerType!=='mouse'||prefetched.has(link.href)) return
      timer=setTimeout(()=>{
        if (document.hidden || !link.matches(':hover')) return
        const hint=document.createElement('link')
        hint.rel='prefetch';hint.as='document';hint.href=link.href
        document.head.append(hint)
        prefetched.add(link.href)
      },160)
    })
    link.addEventListener('pointerleave',()=>clearTimeout(timer))
  }
},{once:true})
