// Use two views of one pre-rendered image for the skyline and the lake.
// Scaling on monitor changes is left to the browser. Never reallocate a viewport bitmap.
const panorama = document.querySelector('.panorama')
if (panorama) {
  const root = document.documentElement
  const motion = window.tsyMotion
  const tall = matchMedia('(max-width:800px), (max-width:1024px) and (max-aspect-ratio:4/5)')
  const host = document.createElement('div')
  host.className = 'scenery'
  host.setAttribute('aria-hidden', 'true')
  panorama.querySelector('.scenery').replaceWith(host)
  let current = '', requested = '', generation = 0, pending = 0, height = 0

  function parallax() {
    pending = 0
    const y = motion.reduced || root.dataset.season === 'off'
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
    const scale = Math.min(panorama.clientWidth / 1100, height / 710, 1.45)
    host.style.setProperty('--edge-size', 640 * scale / 1.45 + 'px')
    move()
    syncScene()
  }
  new ResizeObserver(measure).observe(panorama)
  new MutationObserver(measure).observe(root, {attributes:true,attributeFilter:['data-season']})
  tall.addEventListener('change',measure)
  window.addEventListener('scroll',move,{passive:true})
  for (const event of ['pageshow','online','focus','tsy-motion']) window.addEventListener(event,measure)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)measure()})
  measure()
}
