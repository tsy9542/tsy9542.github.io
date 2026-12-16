const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!motionPreference.matches && 'IntersectionObserver' in window && 'animate' in Element.prototype) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motionPreference.matches) continue;
      const lines = entry.target.querySelectorAll('.about-title-line');
      if (lines.length) {
        entry.target.classList.add('title-revealed');
        lines.forEach((line,index)=>line.animate([
          {opacity:0,transform:'translateY(28px) rotateX(12deg)',filter:'blur(3px)'},
          {opacity:1,transform:'translateY(0) rotateX(0)',filter:'blur(0)'}
        ],{duration:800,delay:index*130,easing:'cubic-bezier(.18,.72,.24,1)',fill:'backwards'}));
      } else {
        entry.target.animate([
          {opacity:.15,transform:'translateY(16px)'},
          {opacity:1,transform:'translateY(0)'}
        ],{duration:550,easing:'cubic-bezier(.2,.65,.35,1)'});
      }
    }
  }, {threshold:.25});
  document.querySelectorAll('main .section h2, #about .about-copy > p, .experience-row h3').forEach(target=>observer.observe(target));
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
