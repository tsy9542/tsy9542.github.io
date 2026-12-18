// Keep both mail links usable even with JavaScript or clipboard access disabled.
const button = document.querySelector('.copy-address')
if (button) {
  const link = document.querySelector('.contact-address a')
  const feedback = document.querySelector('.copy-result')
  let reset
  button.hidden = false
  button.addEventListener('click', async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(link.textContent.trim())
      feedback.textContent = '信箱已複製'
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(link)
      selection?.removeAllRanges()
      selection?.addRange(range)
      feedback.textContent = '請手動複製信箱'
    }
    reset = setTimeout(() => { feedback.textContent = '' }, 3500)
  })
}
