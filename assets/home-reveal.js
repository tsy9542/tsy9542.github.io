const motionPreference = window.tsyMotion;
// Keep all content visible at rest. Re-arm only when a block fully leaves the viewport.
if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
 const played=new WeakSet()
 const running=new Set()
 const targets=document.querySelectorAll('.about-grid>div:first-child,.about-copy>p,.about-facts,.section-heading,.home-projects .project-grid,.experience-row,.article-item,.close-grid')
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
   const parts=lines.length?lines:target.matches('.project-grid')
     ?target.querySelectorAll('.project-card:not([inert])'):[target]
   parts.forEach((part,i)=>{
    const title=lines.length||part.matches('.section-heading')
    const stagger=part.matches('.project-card')?i*90:i*145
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

// Build controls from the same project cards as the portfolio. No autoplay.
function setupProjectPager(section) {
  const grid = section.querySelector('.project-grid')
  const cards = Array.from(grid.children)
  if (!cards.length) return
  const small = matchMedia('(max-width:800px)')
  const nav = section.querySelector('.project-pager')
  const pages = nav.querySelector('.project-pages')
  const [previous, next] = nav.querySelectorAll('.page-step')
  const status = section.querySelector('.project-status')
  const groupSize = () => small.matches ? 1 : 2
  const path = card => card.querySelector('h3 a').getAttribute('href')
  let anchor = Math.max(0, cards.findIndex(card => path(card) === history.state?.homeProject))
  let page = -1
  let size = groupSize()
  let total = Math.ceil(cards.length / size)
  let buttons = []

  function updateNumbers() {
    // Keep targets large on narrow screens, even when more projects are added.
    const limit = small.matches && innerWidth < 360 ? 5 : 8
    const first = Math.max(0, Math.min(page - Math.floor(limit / 2), total - limit))
    buttons.forEach((button, i) => {
      button.hidden = i < first || i >= first + limit
      if (i === page) button.setAttribute('aria-current','page')
      else button.removeAttribute('aria-current')
    })
    previous.setAttribute('aria-disabled', String(page === 0))
    next.setAttribute('aria-disabled', String(page === total - 1))
  }

  function show(target, manual = false) {
    if (target < 0 || target >= total || target === page) return
    const direction = Math.sign(target - page)
    page = target
    const start = page * size
    const focusCard = grid.contains(document.activeElement)
    const visible = cards.slice(start, start + size)
    for (const card of cards) {
      card.toggleAttribute('inert', !visible.includes(card))
      if (manual) card.getAnimations?.().forEach(a => a.cancel())
    }
    updateNumbers()
    if (manual) {
      anchor = start
      try {
        history.replaceState({...history.state, homeProject:path(cards[anchor])}, '')
      } catch { /* Navigation still works if the history API is unavailable. */ }
      if (!motionPreference.reduced && grid.animate) {
        visible.forEach((card,i)=>card.animate([
          {opacity:.55, transform:`translateX(${direction*14}px)`},
          {opacity:1, transform:'translateX(0)'}
        ],{duration:245,delay:i*32,easing:'cubic-bezier(.2,.72,.21,1)',fill:'backwards'}))
      }
    }
    if (focusCard && !visible.some(card => card.contains(document.activeElement))) {
      visible[0].querySelector('h3 a').focus({preventScroll:true})
    }
    const titles = visible.map(card => card.querySelector('h3').textContent)
    status.textContent = `第 ${page+1} 頁，共 ${total} 頁。${titles.join('、')}`
  }

  function layout() {
    const refocus = pages.contains(document.activeElement)
    const focused = cards.findIndex(card => card.contains(document.activeElement))
    if (focused !== -1) anchor = focused
    size = groupSize()
    total = Math.ceil(cards.length / size)
    nav.hidden = total < 2
    buttons = Array.from({length:total}, (_, i) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = String(i+1).padStart(small.matches ? 1 : 2, '0')
      button.setAttribute('aria-controls',grid.id)
      button.setAttribute('aria-label',`第 ${i+1} 頁，共 ${total} 頁`)
      button.addEventListener('click',()=>show(i,true))
      return button
    })
    pages.replaceChildren(...buttons)
    page = -1
    show(Math.floor(anchor / size))
    section.dataset.paged = ''
    if (refocus && total > 1) buttons[page].focus({preventScroll:true})
  }

  previous.addEventListener('click',()=>show(page - 1,true))
  next.addEventListener('click',()=>show(page + 1,true))
  section.addEventListener('keydown',event=>{
    if(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const key = event.key
    const target = key==='ArrowLeft' ? page-1 : key==='ArrowRight' ? page+1
      : nav.contains(event.target) && key==='Home' ? 0
      : nav.contains(event.target) && key==='End' ? total-1 : null
    if(target === null) return
    event.preventDefault()
    show(target,true)
    if (pages.contains(event.target)) buttons[page].focus({preventScroll:true})
  })

  let start = null
  grid.addEventListener('touchstart',e=>{
    start = e.touches.length === 1 ? e.touches[0] : null
  },{passive:true})
  grid.addEventListener('touchcancel',()=>{start=null},{passive:true})
  grid.addEventListener('touchend',e=>{
    if (!start || e.touches.length) return
    const dx = e.changedTouches[0].clientX - start.clientX
    const dy = e.changedTouches[0].clientY - start.clientY
    start = null
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)*1.6) return
    if (e.cancelable) e.preventDefault()
    show(page + (dx < 0 ? 1 : -1),true)
  },{passive:false})
  small.addEventListener('change',layout)
  matchMedia('(max-width:359px)').addEventListener('change',updateNumbers)
  layout()
}

const homeProjects = document.querySelector('.home-projects')
if (homeProjects) setupProjectPager(homeProjects)
