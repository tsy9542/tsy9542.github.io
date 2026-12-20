const motionPreference = window.tsyMotion;
// Keep all content visible at rest. Re-arm only when a block fully leaves the viewport.
if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
 const played=new WeakSet()
 const running=new Set()
 const targets=document.querySelectorAll('.about-grid>div:first-child,.about-copy>p,.about-facts,.section-heading,.home-projects .project-book,.experience-row,.article-item,.close-grid')
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting,intersectionRatio} of entries){
   if(!isIntersecting){
    played.delete(target)
    target.classList.remove('title-revealed')
    continue
   }
   if(intersectionRatio<.075 || played.has(target) || motionPreference.reduced)continue
   played.add(target)
   target.classList.add('title-revealed')
   const lines=target.querySelectorAll('.about-title-line')
   const parts=lines.length?lines:[target]
   parts.forEach((part,i)=>{
    const title=lines.length||part.matches('.section-heading')
    const stagger=i*145
    const animation=part.animate([
     {opacity:.24,transform:title?'translateY(32px) rotate(-1.5deg)':'translateY(22px)'},
     {opacity:1,transform:'translateY(0)'}
    ],{duration:title?850:660,delay:stagger,easing:'cubic-bezier(.2,.72,.21,1)',fill:'backwards'})
    running.add(animation)
    animation.onfinish=animation.oncancel=()=>running.delete(animation)
   })
  }
 },{threshold:[0,.075],rootMargin:'0px 0px -6% 0px'})
 targets.forEach(el=>observer.observe(el))
 window.addEventListener('tsy-motion',()=>{
  if(motionPreference.reduced) {
   for(const animation of running)animation.cancel()
  } else {
   for(const el of targets){played.delete(el);observer.unobserve(el);observer.observe(el)}
  }
 })
}

// Touch has no hover: reveal first, follow on the next tap. Native links remain
// available to keyboards, assistive technology and browsers without JavaScript.
const orbitNav = document.querySelector('.orbit-navigation');
if (orbitNav) {
  let pointerType = '';
  const clearSelection = () => orbitNav.querySelectorAll('.is-revealed').forEach(link => link.classList.remove('is-revealed'));
  orbitNav.addEventListener('pointerdown', event => { pointerType = event.pointerType; });
  orbitNav.addEventListener('click', event => {
    const link = event.target.closest('.orbit-entry');
    if (!link || event.detail === 0) return;
    const type = event.pointerType || pointerType;
    if ((type === 'touch' || type === 'pen') && !link.classList.contains('is-revealed')) {
      event.preventDefault();
      clearSelection();
      link.classList.add('is-revealed');
    }
  });
  document.addEventListener('pointerdown', event => { if (!orbitNav.contains(event.target)) clearSelection(); }, {passive:true});
  orbitNav.addEventListener('focusout', event => { if (!orbitNav.contains(event.relatedTarget)) clearSelection(); });
  orbitNav.addEventListener('keydown', event => { if (event.key === 'Escape') clearSelection(); });
}

// A single spread per project. Only the two sides of the turning sheet move.
function setupProjectBook(section) {
  const book = section.querySelector('.project-book')
  if (!book || !book.children.length) return
  const spreads = Array.from(book.children)
  const nav = section.querySelector('.project-pager')
  const pages = nav.querySelector('.project-pages')
  const [previous, next] = nav.querySelectorAll('.page-step')
  const status = section.querySelector('.project-status')
  const small = matchMedia('(max-width:740px)')
  const narrow = matchMedia('(max-width:519px)')
  const tiny = matchMedia('(max-width:359px)')
  const path = spread => spread.querySelector('h3 a').getAttribute('href')
  const title = spread => spread.querySelector('h3').textContent
  const total = spreads.length
  let page = -1
  let finishTurn = () => {}

  function turn(old, current, direction) {
    if (!book.animate || motionPreference.reduced) return
    if (small.matches) {
      // On narrow screens a page slides across the previous one, within the cover.
      old.dataset.departing = ''
      const full = {clipPath:'inset(0 0 0 0 round 6px)'}
      const folded = {clipPath:'inset(0 100% 0 0 round 6px)'}
      const sheet = direction > 0 ? old : current
      sheet.dataset.sliding = ''
      const slide = sheet.animate(direction > 0 ? [full,folded] : [folded,full],
        {duration:330,easing:'cubic-bezier(.3,.07,.15,1)',fill:'both'})
      finishTurn = () => {
        slide.onfinish = slide.oncancel = null
        slide.cancel()
        delete old.dataset.departing
        delete sheet.dataset.sliding
        finishTurn = () => {}
      }
      slide.onfinish = slide.oncancel = finishTurn
      return
    }
    const front = old.querySelector(direction > 0 ? '.book-copy' : '.book-art')
    const back = current.querySelector(direction > 0 ? '.book-art' : '.book-copy')
    old.dataset.departing = ''
    front.dataset.turning = back.dataset.turning = ''
    const angle = degrees => ({transform:`perspective(5600px) rotateY(${degrees}deg)`})
    const out = front.animate([angle(0),angle(-90*direction)],
      {duration:245,easing:'ease-in',fill:'both'})
    const into = back.animate([angle(90*direction),angle(0)],
      {delay:245,duration:285,easing:'ease-out',fill:'both'})
    finishTurn = () => {
      into.onfinish = into.oncancel = null
      out.cancel()
      into.cancel()
      delete old.dataset.departing
      delete front.dataset.turning
      delete back.dataset.turning
      finishTurn = () => {}
    }
    into.onfinish = into.oncancel = finishTurn
  }

  const buttons = spreads.map((spread, i) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.setAttribute('aria-controls',book.id)
    button.setAttribute('aria-label',`Project ${i+1}, ${title(spread)}`)
    button.title = title(spread)
    button.addEventListener('click',()=>show(i))
    return button
  })
  pages.replaceChildren(...buttons)
  nav.hidden = total < 2

  function updateNumbers() {
    const limit = tiny.matches ? 3 : narrow.matches ? 5 : 8
    const first = Math.max(0, Math.min(page - Math.floor(limit / 2), total - limit))
    buttons.forEach((button, i) => {
      button.hidden = i < first || i >= first + limit
      button.textContent = String(i+1).padStart(small.matches ? 1 : 2,'0')
      if (i === page) button.setAttribute('aria-current','page')
      else button.removeAttribute('aria-current')
    })
    previous.setAttribute('aria-disabled', String(page === 0))
    next.setAttribute('aria-disabled', String(page === total-1))
  }

  function show(target) {
    if (target < 0 || target >= total || page === target) return
    finishTurn()
    const old = spreads[page]
    const current = spreads[target]
    const refocus = book.contains(document.activeElement)
    const direction = Math.sign(target - page)
    page = target
    spreads.forEach(spread => spread.toggleAttribute('inert', spread !== current))
    updateNumbers()
    if (old) {
      try {
        history.replaceState({...history.state,homeProject:path(current)},'')
      } catch { /* Back navigation can fall back to the first page. */ }
      turn(old,current,direction)
      if (refocus) current.querySelector('h3 a').focus({preventScroll:true})
    }
    status.textContent = `Project ${page+1} of ${total}. ${title(current)}`
  }

  previous.addEventListener('click',()=>show(page - 1))
  next.addEventListener('click',()=>show(page + 1))
  section.addEventListener('keydown',event=>{
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const key = event.key
    const target = key==='ArrowLeft' ? page-1 : key==='ArrowRight' ? page+1
      : nav.contains(event.target) && key==='Home' ? 0
      : nav.contains(event.target) && key==='End' ? total-1 : null
    if (target === null) return
    event.preventDefault()
    show(target)
    if (pages.contains(event.target)) buttons[page].focus({preventScroll:true})
  })

  // Drag the illustration with a mouse. Leave text selection and links native.
  let drag = null
  book.addEventListener('pointerdown',e=>{
    if (e.pointerType !== 'mouse' || e.button !== 0 || !e.target.closest('.book-art')) return
    drag = {pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY}
    book.setPointerCapture(e.pointerId)
  })
  book.addEventListener('lostpointercapture',()=>{drag=null})
  book.addEventListener('pointerup',e=>{
    if (!drag || e.pointerId !== drag.pointerId) return
    const dx = e.clientX - drag.clientX
    const dy = e.clientY - drag.clientY
    drag = null
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)*1.6) show(page + (dx < 0 ? 1 : -1))
  })

  let start = null
  book.addEventListener('touchstart',e=>{
    const touch = e.touches[0]
    // Leave screen-edge navigation, links and multi-touch gestures to the browser.
    start = e.touches.length === 1 && !e.target.closest('a,button,input,select,textarea')
      && touch.clientX > 24 && touch.clientX < innerWidth - 24 ? touch : null
  },{passive:true})
  book.addEventListener('touchcancel',()=>{start=null},{passive:true})
  book.addEventListener('touchend',e=>{
    if (!start || e.touches.length) return
    const dx = e.changedTouches[0].clientX - start.clientX
    const dy = e.changedTouches[0].clientY - start.clientY
    start = null
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)*1.6) return
    if (e.cancelable) e.preventDefault()
    show(page + (dx < 0 ? 1 : -1))
  },{passive:false})
  small.addEventListener('change',()=>{finishTurn();updateNumbers()})
  narrow.addEventListener('change',updateNumbers)
  tiny.addEventListener('change',updateNumbers)
  window.addEventListener('tsy-motion',()=>finishTurn())
  window.addEventListener('pagehide',()=>finishTurn())
  const returning = performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
  const saved = returning ? spreads.findIndex(s => path(s) === history.state?.homeProject) : -1
  show(Math.max(0,saved))
  section.dataset.paged = ''
}

const homeProjects = document.querySelector('.home-projects')
if (homeProjects) setupProjectBook(homeProjects)
