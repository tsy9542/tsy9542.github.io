const motionPreference = window.tsyMotion;
// Keep all content visible at rest. Re-arm only when a block fully leaves the viewport.
if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
 const played=new WeakSet()
 const running=new Set()
 const targets=document.querySelectorAll('.about-grid>div:first-child,.about-copy>p,.about-facts,.section-heading,.project-card,.experience-row,.article-item,.close-grid')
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
    const stagger=part.matches('.project-card:nth-child(2)')&&innerWidth>800?110:0
    const animation=part.animate([
     {opacity:.24,transform:title?'translateY(32px) rotate(-1.5deg)':'translateY(22px)'},
     {opacity:1,transform:'translateY(0)'}
    ],{duration:title?850:660,delay:i*145+stagger,easing:'cubic-bezier(.2,.72,.21,1)',fill:'backwards'})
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
