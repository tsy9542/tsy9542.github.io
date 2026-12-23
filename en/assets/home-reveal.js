const motionPreference = window.tsyMotion;
const touchBook = matchMedia('(hover:none) and (pointer:coarse)')
// Re-enter from below only after the block has left the screen completely.
// Leave space for the title's initial offset so it cannot re-arm itself.
if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
 const running=new Set()
 const targets=document.querySelectorAll([
  '.about-grid>div:first-child','.about-copy>p','.about-facts',
  '.view-home .section-heading','.home-projects .project-book',
  '.experience-row','.view-home .article-list>.article-item','.close-grid'
 ].join(','))
 const reset=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting && entry.boundingClientRect.top>=entry.rootBounds?.bottom)
    entry.target.classList.remove('title-revealed')
  }
 },{rootMargin:'0px 0px 48px 0px'})
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting,intersectionRatio} of entries){
   if(!isIntersecting || intersectionRatio<.075 || target.classList.contains('title-revealed'))continue
   target.classList.add('title-revealed')
   const book=target.matches('.project-book')
   if(motionPreference.reduced || (book && touchBook.matches))continue
   const lines=target.querySelectorAll('.about-title-line')
   const heading=target.matches('.section-heading')
   const title=lines.length>0 || heading
   // Reveal date and summary together. The note link and its borders stay put.
   const note=target.matches('.article-item')
   const parts=note?[...target.children]:lines.length?lines:[heading?target.firstElementChild:target]
   parts.forEach((part,i)=>{
    const animation=part.animate([
     {opacity:book ? .6 : .24,transform:title?'translateY(32px) rotate(-1.5deg)':book?'translateY(8px)':'translateY(22px)'},
     {opacity:1,transform:'translateY(0)'}
    ],{duration:title?850:book?320:660,delay:lines.length?i*145:0,easing:'cubic-bezier(.2,.72,.21,1)',fill:'backwards'})
    running.add(animation)
    animation.onfinish=animation.oncancel=()=>running.delete(animation)
   })
  }
 },{threshold:[0,.075],rootMargin:'0px 0px -6% 0px'})
 targets.forEach(el=>{observer.observe(el);reset.observe(el)})
 window.addEventListener('tsy-motion',()=>{
  if(motionPreference.reduced)for(const animation of running)animation.cancel()
 })
}

// Touch labels are always visible. Keep single-tap navigation native.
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
    if (small.matches || touchBook.matches) {
      // Keep reading and hit targets in place. Crossfade only the two visible
      // spreads instead of clipping a tall sheet on every animation frame.
      old.dataset.departing = ''
      current.dataset.sliding = ''
      const slide = current.animate([
        {opacity:0,transform:'translateX('+direction*6+'px)'},
        {opacity:1,transform:'translateX(0)'}
      ],{duration:210,easing:'cubic-bezier(.2,.72,.22,1)'})
      finishTurn = () => {
        slide.onfinish = slide.oncancel = null
        slide.cancel()
        delete old.dataset.departing
        delete current.dataset.sliding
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
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button') || !e.target.closest('.book-art')) return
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

  // Reject a vertical start for the entire gesture, even if the finger
  // later curves sideways. The browser owns edge swipes and all zooming.
  let start = null
  const clearSwipe = () => { start = null }
  const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01
  book.addEventListener('touchstart',e=>{
    clearSwipe()
    if (e.touches.length !== 1 || zoomed() || e.target.closest('a,button,input,select,textarea,summary')) return
    const {clientX:x,clientY:y,identifier} = e.touches[0]
    if (x <= 30 || x >= innerWidth - 30) return
    start = {x,y,identifier,top:scrollY}
  },{passive:true})
  book.addEventListener('touchmove',e=>{
    if (!start) return
    if (e.touches.length !== 1 || zoomed()) return clearSwipe()
    const finger=e.touches[0]
    const dx=Math.abs(finger.clientX-start.x),dy=Math.abs(finger.clientY-start.y)
    if ((dy>10 && dy>=dx) || Math.abs(scrollY-start.top)>5) clearSwipe()
  },{passive:true})
  book.addEventListener('touchcancel',clearSwipe,{passive:true})
  book.addEventListener('touchend',e=>{
    const origin=start
    clearSwipe()
    if (!origin || e.touches.length || zoomed() || Math.abs(scrollY-origin.top)>5) return
    const finger=e.changedTouches[0]
    if (!finger || finger.identifier !== origin.identifier) return
    const dx=finger.clientX-origin.x,dy=finger.clientY-origin.y
    if (Math.abs(dx)<48 || Math.abs(dx)<Math.abs(dy)*1.8) return
    show(page + (dx < 0 ? 1 : -1))
  },{passive:true})
  window.addEventListener('pagehide',clearSwipe)
  window.addEventListener('orientationchange',()=>{clearSwipe();finishTurn()})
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
