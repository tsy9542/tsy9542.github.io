// Native selects plus the existing category controls, one pass per interaction.
// Only known option values are used. URLs survive the bilingual page switch.
const tools = document.querySelector('.project-tools')
const use = document.querySelector('#project-use')
const platform = document.querySelector('#project-platform')
const reset = document.querySelector('#project-reset')
const count = document.querySelector('#project-count')
const categories = [...document.querySelectorAll('.filter-bar [data-filter]')]
const cards = [...document.querySelectorAll('.project-card[data-category]')]
const en = document.documentElement.lang.startsWith('en')
let selected = categories[0]

function filter(write = false) {
  for (const item of categories) {
    item.classList.toggle('active', item === selected)
    item.setAttribute('aria-pressed', String(item === selected))
  }
  let visible = 0
  for (const card of cards) {
    const data = card.dataset
    card.hidden = (selected !== categories[0] && data.category !== selected.dataset.filter)
      || (use.value !== '' && !data.use.split(' ').includes(use.value))
      || (platform.value !== '' && data.platform !== platform.value)
    if (!card.hidden) visible++
  }
  count.textContent = visible
    ? en ? visible === 1 ? '1 project' : visible + ' projects' : visible + ' 件作品'
    : en ? 'No matches. Try fewer filters.' : '找不到符合的作品，請減少篩選條件。'
  reset.disabled = selected === categories[0] && !use.value && !platform.value
  if (!write) return
  const url = new URL(location.href)
  const category = selected === categories[0] ? '' : selected.dataset.filter
  for (const [key, value] of [['category',category], ['use',use.value], ['platform',platform.value]]) {
    if (value) url.searchParams.set(key,value)
    else url.searchParams.delete(key)
  }
  history.replaceState(history.state,'',url)
}

function restore() {
  const params = new URLSearchParams(location.search)
  selected = categories.find(button => button.dataset.filter === params.get('category')) || categories[0]
  for (const [key, input] of [['use',use], ['platform',platform]]) {
    const value = params.get(key)
    input.value = [...input.options].some(option => option.value === value) ? value : ''
  }
  filter()
}

for (const button of categories) button.addEventListener('click', () => {
  selected = button
  filter(true)
})
for (const input of [use,platform]) input.addEventListener('change', () => filter(true))
reset.addEventListener('click', () => {
  selected = categories[0]
  use.value = platform.value = ''
  filter(true)
  use.focus({preventScroll:true})
})
addEventListener('pageshow', e => { if (e.persisted) restore() })
addEventListener('popstate', restore)
restore()
tools.hidden = false
