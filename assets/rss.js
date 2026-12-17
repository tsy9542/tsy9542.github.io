const address = document.querySelector('#rss-url')
const copy = document.querySelector('#rss-copy')
const message = document.querySelector('#rss-status')

function selectAddress() {
  address.focus()
  address.select()
  address.setSelectionRange(0, address.value.length)
}
address.addEventListener('click', selectAddress)
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.value)
    message.textContent = '已複製網址，請貼到 RSS 閱讀器完成訂閱。'
  } catch {
    selectAddress()
    message.textContent = '已選取網址，請長按或使用鍵盤複製。'
  }
})
copy.hidden = false

// Keep the copy controls usable even when the independent preview is unavailable.
async function showRecent() {
  const response = await fetch('/feed.xml')
  if (!response.ok) throw Error('Failed to load feed')
  const xml = new DOMParser().parseFromString(await response.text(), 'application/xml')
  const list = document.querySelector('#rss-preview')
  for (const item of xml.querySelectorAll('rss > channel > item')) {
    const title = item.querySelector('title')?.textContent.trim()
    const href = item.querySelector('link')?.textContent.trim()
    if (!title || !href) continue
    let url
    try { url = new URL(href) } catch { continue }
    if (url.origin !== new URL(address.value).origin || !url.pathname.startsWith('/blog/')) continue
    const row = document.createElement('li')
    const anchor = document.createElement('a')
    const category = document.createElement('span')
    category.textContent = item.querySelector('category')?.textContent || '研究筆記'
    anchor.href = url.pathname
    anchor.append(category, title)
    row.append(anchor)
    list.append(row)
    if (list.children.length === 3) break
  }
  if (!list.children.length) throw Error('No notes in feed')
  list.hidden = false
}
showRecent().catch(() => { document.querySelector('#rss-error').hidden = false })
