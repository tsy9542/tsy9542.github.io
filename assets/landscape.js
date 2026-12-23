// Use two views of one pre-rendered image for the skyline and the lake.
// Scaling on monitor changes is left to the browser. Never reallocate a viewport bitmap.
const panorama = document.querySelector('.panorama')
if (panorama) {
  const root = document.documentElement
  const motion = window.tsyMotion
  const tall = matchMedia('(max-width:800px), (max-width:1024px) and (max-aspect-ratio:4/5)')
  const touchScene = matchMedia('(hover:none) and (pointer:coarse)')
  const host = document.createElement('div')
  host.className = 'scenery'
  host.setAttribute('aria-hidden', 'true')
  panorama.querySelector('.scenery').replaceWith(host)
  let current = '', requested = '', generation = 0, pending = 0, height = 0
  const reflection = profileReflection(document.querySelector('#about .section-kicker'))

  function parallax() {
    pending = 0
    reflection?.draw()
    const y = touchScene.matches || motion.reduced || root.dataset.season === 'off'
      ? 0 : Math.min(Math.max(scrollY, 0), height)
    host.style.setProperty('--sky-y', y * .095 + 'px')
    host.style.setProperty('--lake-y', y * .032 + 'px')
    host.style.setProperty('--edge-zoom', 1 + y * .00016)
  }
  function move() {
    if (!pending) pending = requestAnimationFrame(parallax)
  }
  async function preload(src) {
    const image = new Image()
    image.src = src
    await image.decode()
    return image
  }
  async function syncScene() {
    const season = root.dataset.season
    // The silver night shares the lake and mountain silhouette. Its open
    // shore, sky lighting and starlight are drawn separately in the theme.
    const openShore = season === 'moon' || season === 'off'
    const theme = openShore ? 'winter' : season
    const profile = tall.matches ? 'tall' : 'wide'
    const key = season + '-' + profile
    if (requested === key) return
    requested = key
    const id = ++generation
    if (current === key) return
    const base = '/assets/scenes/' + theme + '-'
    // Keep the previous scene visible until every new image is ready.
    try {
      const [atlas, edge] = await Promise.all([
        preload(base + profile + '.webp'),
        openShore ? null : preload(base + 'edge.webp')
      ])
      if (id !== generation) return
      const scene = document.createElement('div')
      scene.className = 'scene-paint'
      scene.dataset.art = key
      for (const part of ['sky', 'shore', 'near']) {
        if (part === 'near' && !edge) continue
        const layer = document.createElement('div')
        layer.className = part
        layer.style.backgroundImage = 'url("' + (part === 'near' ? edge.src : atlas.src) + '")'
        scene.append(layer)
      }
      const previous = host.lastElementChild
      host.replaceChildren(scene)
      if (previous && !motion.reduced && current.split('-')[0] !== season && previous.animate) {
        previous.style.zIndex='1'
        host.prepend(previous)
        const fade = previous.animate([{opacity:1},{opacity:0}],{duration:420, easing:'ease-out'})
        fade.onfinish = fade.oncancel = () => previous.remove()
      }
      current = key
    } catch {
      // A disconnected display or a failed fetch must not erase the last good frame.
      if (generation === id) requested = ''
    }
  }
  function measure() {
    height = panorama.clientHeight
    reflection?.measure()
    const scale = Math.min(panorama.clientWidth / 1100, height / 710, 1.45)
    host.style.setProperty('--edge-size', 640 * scale / 1.45 + 'px')
    move()
    syncScene()
  }
  new ResizeObserver(measure).observe(panorama)
  document.fonts.ready.then(measure)
  new MutationObserver(measure).observe(root, {attributes:true,attributeFilter:['data-season']})
  tall.addEventListener('change',measure)
  function bindScroll(){
    if (touchScene.matches || motion.reduced) window.removeEventListener('scroll',move)
    else window.addEventListener('scroll',move,{passive:true})
    move()
  }
  touchScene.addEventListener('change',bindScroll)
  window.addEventListener('tsy-motion',bindScroll)
  bindScroll()
  for (const event of ['pageshow','online','focus','tsy-motion']) window.addEventListener(event,measure)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)measure()})
  measure()

  // Anchor the flight to the caption itself so font and language changes
  // cannot separate the last frame from the end of the rule.
  function profileReflection(label) {
    if (!label) return
    const star = 'M0 -6.5 Q.7 -.8 5.5 0 Q.7 .8 0 6.5 Q-.7 .8 -5.5 0 Q-.7 -.8 0 -6.5Z'
    label.insertAdjacentHTML('beforeend', `
      <svg class="profile-reflection" aria-hidden="true" viewBox="-5.5 -6.5 11 13" fill="currentColor">
        <defs>
          <linearGradient id="wake" gradientUnits="userSpaceOnUse" x1="0" x2="0">
            <stop stop-color="currentColor" stop-opacity="0"/>
            <stop offset=".999" stop-color="currentColor" stop-opacity=".7"/>
            <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="glint">
            <stop stop-color="currentColor" stop-opacity=".34"/>
            <stop offset=".48" stop-color="currentColor" stop-opacity=".09"/>
            <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <path d="${star}"/>
        <path class="trail" fill="none" stroke="url(#wake)"/>
        <g opacity="0"><circle r="17" fill="url(#glint)"/><path d="${star}" fill="#fff"/></g>
      </svg>`)
    label.classList.add('has-reflection')
    const svg = label.querySelector('.profile-reflection')
    const trail = svg.querySelector('.trail'), light = svg.querySelector('g')
    const fade = svg.querySelector('linearGradient')
    let dx, dy, bend, start, distance, previous
    function measure() {
      const mark = svg.getBoundingClientRect(), lake = panorama.getBoundingClientRect()
      const peak = parseFloat(getComputedStyle(panorama).getPropertyValue('--peak-x'))
      dx = lake.left + lake.width * peak - mark.left - mark.width / 2
      dy = lake.bottom - lake.height * .063 - mark.top - mark.height / 2
      bend = Math.abs(dx) < 180 ? 32 : 0
      start = Math.max(0, lake.bottom + scrollY - innerHeight * .93)
      distance = Math.max(160, Math.min(360, innerHeight * .37))
      // The two control points split the height into thirds, so y is linear in t.
      trail.setAttribute('d', `M${dx} ${dy} C${dx+bend} ${dy*2/3} ${-bend} ${dy/3} 0 0`)
      previous = null
    }
    function draw() {
      const t = touchScene.matches || motion.reduced || root.dataset.season === 'off' ? 1
        : Math.min(1, Math.max(0, (scrollY - start) / distance))
      if (previous === t) return
      previous = t
      const u = 1 - t
      const x = dx*u*u*(1+2*t) + 3*bend*t*u*(u-t)
      const y = dy*u
      const opacity = Math.min(1, u*5)
      light.setAttribute('transform', `translate(${x} ${y}) scale(${1 + .46*u})`)
      light.style.opacity = opacity
      trail.style.opacity = opacity
      fade.setAttribute('y1', y + dy*.38)
      fade.setAttribute('y2', y)
    }
    return {measure, draw}
  }
}
