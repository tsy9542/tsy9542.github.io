// A local, sequential model of one account. A and B are stable request IDs.
// No file is sent. A rejected request never creates a job.
const anchor = document.querySelector('.article-content #part-7 + p')
if (anchor) {
  const en = document.documentElement.lang === 'en'
  const t = (zh, english) => en ? english : zh
  const style = document.createElement('style')
  style.textContent = `
    .quota-lab{margin:1.6rem 0;padding:clamp(12px,3vw,24px);background:#18283a;border:1px solid var(--rule);border-radius:14px;color:#e4efff;font-size:.96rem;line-height:1.65}
    .quota-lab .quota-bar,.quota-lab .quota-stats,.quota-lab .quota-controls{display:grid;gap:.65rem;align-items:center}
    .quota-lab .quota-bar{grid-template-columns:1fr auto;color:var(--note);font-weight:600}
    .quota-lab .quota-stats{margin:1rem 0;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:.85em}
    .quota-lab .quota-stats div{border-radius:8px;padding:.6rem .15rem;background:#101e2c;color:var(--dim)}
    .quota-lab b{display:block;font-size:1.6rem;color:#f3f6fd;font-variant-numeric:tabular-nums;line-height:1.4}
    .quota-lab .quota-controls{grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch}
    .quota-lab button{min-height:44px;border:1px solid #6784a6;border-radius:8px;color:inherit;background:transparent;padding:.4rem .25rem;line-height:1.45}
    .quota-lab button[data-action="reset"]{padding:.3em .65em;font-size:.9em;border-color:transparent;text-decoration:underline;text-underline-offset:4px}
    .quota-lab button[data-request]{color:#142438;background:var(--note);border-color:transparent;font-weight:600}
    .quota-lab button:enabled:hover{border-color:#eff6ff;filter:brightness(1.09)}
    .quota-lab button:disabled{color:#91a3b8;border-color:var(--rule);cursor:default}
    .quota-lab [role=status]{border-top:1px solid var(--rule);padding-top:.85rem;margin-top:1rem;min-height:4.25em}
    @media print{.quota-lab{display:none}}
  `
  document.head.append(style)
  const lab = document.createElement('section')
  lab.className = 'quota-lab'
  lab.setAttribute('aria-labelledby', 'quota-title')
  lab.innerHTML = `<div class="quota-bar"><span id="quota-title">`+t('匯出練習 · 兩個分頁','Export lab · Two tabs')+`</span><button data-action="reset">`+t('重設','Reset')+`</button></div>
    <div class="quota-stats">`+[t('已成功','Used'),t('已預留','Reserved'),t('可用','Free')].map(x=>'<div>'+x+'<b></b></div>').join('')+`</div>
    <div class="quota-controls">
      <button data-request="A"></button><button data-request="B"></button>
      <button data-action="success"></button><button data-action="failure"></button>
    </div>
    <div role="status" aria-atomic="true"></div>`
  anchor.after(lab)
  const buttons = [...lab.querySelectorAll('[data-request]')]
  const success = lab.querySelector('[data-action=success]')
  const failure = lab.querySelector('[data-action=failure]')
  const jobs = new Map()
  let used, pending, step
  function show(message) {
    const reserved = Number(Boolean(pending))
    const counts = [used, reserved, 3 - used - reserved]
    lab.querySelectorAll('b').forEach((el,i)=>{ el.textContent = counts[i] })
    for(const btn of buttons) {
      const id = btn.dataset.request
      btn.textContent = (jobs.has(id) ? t('重送 ','Retry ') : t('送出 ','Submit '))+id
    }
    success.disabled = failure.disabled = !pending
    success.textContent = pending ? pending+t(' 成功',' succeeds') : t('產檔成功','Succeed')
    failure.textContent = pending ? pending+t(' 失敗',' fails') : t('產檔失敗','Fail')
    lab.querySelector('[role=status]').textContent = (step ? t('第 '+step+' 步　','Step '+step+' · ') : '') + message +
      (used === 3 || (jobs.size === 2 && !pending) ? t(' 可重設後再試。',' Reset to try again.') : '')
  }
  function reset() {
    jobs.clear()
    used = 2
    pending = null
    step = 0
    show(t('剩一次額度。先送出 A，重送 A，再送出 B。','One slot left. Submit A, retry A, then submit B.'))
  }
  function submit(id) {
    step++
    if (jobs.has(id)) return show(id+t(' 已受理，原狀態為「',' already exists (')+jobs.get(id)+t('」。不重複計次。','). No extra charge.'))
    if (pending) return show(pending+t(' 已預留最後一次，',' holds the last slot. ')+id+t(' 未建立工作。',' was declined.'))
    if (used >= 3) return show(t('額度已用完，','All slots used. ')+id+t(' 未建立工作。',' was declined.'))
    pending = id
    jobs.set(id,t('處理中','in progress'))
    show(t('受理 ','Accepted ')+id+t('，先預留一次。試著重送或從另一個分頁申請。','. One slot reserved. Retry or submit from the other tab.'))
  }
  function finish(ok) {
    if (!pending) return
    step++
    const id = pending
    jobs.set(id,ok ? t('成功','completed') : t('失敗','failed'))
    if(ok) used++
    pending = null
    show(id+(ok ? t(' 已可下載，預留轉為已用。試著重送同一編號。',' is ready. The slot is charged. Retry the same ID.') : t(' 產檔失敗，已歸還額度。新的工作要用新編號。',' failed. Slot released. A new job needs a new ID.')))
  }
  buttons.forEach(btn=>btn.addEventListener('click',()=>submit(btn.dataset.request)))
  success.addEventListener('click',()=>finish(true))
  failure.addEventListener('click',()=>finish(false))
  lab.querySelector('[data-action=reset]').addEventListener('click',reset)
  reset()
}
