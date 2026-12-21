// Without JavaScript the article shows every screenshot in order.
const gallery = document.querySelector('.nagi-gallery')
if (gallery) {
  const controls = gallery.querySelector('.nagi-tabs')
  const buttons = Array.from(controls.querySelectorAll('button'))
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')))
  function select(index) {
    buttons.forEach((button,i) => {
      button.setAttribute('aria-pressed',String(index === i))
      panels[i].hidden = i !== index
    })
  }
  buttons.forEach((button,i) => {
    button.addEventListener('click', () => select(i))
    button.addEventListener('keydown', event => {
      const next = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}[event.key]
      if (typeof next !== 'number') return
      event.preventDefault()
      const active = (next+buttons.length)%buttons.length
      buttons[active].focus()
      select(active)
    })
  })
  select(0)
  controls.hidden = false
}
