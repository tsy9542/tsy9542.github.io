const one=s=>document.querySelector(s)
const many=s=>[...document.querySelectorAll(s)]
if(one('#entries')){
  const rows=many('.entry'), buttons=many('[data-topic-filter]'), field=one('#note-query')
  const corpus=new Map(many('#finder a').map(a=>[a.href,(a.innerText+' '+a.dataset.words).toLowerCase()]))
  let topic=''
  function refresh(write=false){
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.topicFilter===topic))
    const q=field.value.trim(), terms=q.toLowerCase().split(/\s+/)
    let count=0
    for(const row of rows){
      const content=row.textContent.toLowerCase()+' '+(corpus.get(row.href)||'')
      row.hidden=Boolean((topic&&row.dataset.topic!==topic)||!terms.every(term=>content.includes(term)))
      if(!row.hidden)count++
    }
    one('#note-count').textContent=(topic||q?'符合條件 '+count:'共 '+count)+' 篇'
    one('#no-match').hidden=!!count
    if(write){
      const url=new URL(location.href)
      for(const [name,value] of Object.entries({q,topic})) value?url.searchParams.set(name,value):url.searchParams.delete(name)
      history.replaceState(null,'',url)
    }
  }
  function init(){
    const p=new URLSearchParams(location.search)
    field.value=p.get('q')||''
    topic=buttons.some(b=>b.dataset.topicFilter===p.get('topic'))?p.get('topic'):''
    refresh()
  }
  for(const button of buttons)button.onclick=()=>{topic=button.dataset.topicFilter;refresh(true)}
  field.oninput=()=>refresh(true)
  one('#no-match button').onclick=()=>{field.value='';topic='';refresh(true);field.focus()}
  addEventListener('pageshow',init);init()
}
if(one('.reader')){
  const sections=many('.article-content h2'), links=many('.contents nav a'), panel=one('.contents')
  const compact=matchMedia('(max-width: 900px)')
  function layout(){panel.open=!compact.matches}
  layout();compact.addEventListener('change',layout)
  for(const a of links)a.onclick=()=>{if(compact.matches)panel.open=false}
  let scheduled=false
  function update(){
    if(scheduled)return
    scheduled=true
    requestAnimationFrame(()=>{
      const index=Math.max(0,sections.findLastIndex(h=>h.getBoundingClientRect().top<innerHeight*.28))
      links.forEach((a,i)=>i===index?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
      scheduled=false
    })
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update()
  for(const button of many('[data-snippet]')){
    let timer
    button.onclick=async()=>{
      const code=button.closest('figure').querySelector('code'),label=button.querySelector('span')
      try{
        await navigator.clipboard.writeText(code.textContent)
        label.textContent='已複製'
      }catch{
        const range=document.createRange();range.selectNodeContents(code)
        getSelection().removeAllRanges();getSelection().addRange(range)
        label.textContent='已選取，請複製'
      }
      clearTimeout(timer)
      timer=setTimeout(()=>{label.textContent='複製'},2200)
    }
  }
  for(const demo of many('.ferry-demo')){
    const list=demo.querySelector('[data-list]'),form=demo.querySelector('form'),result=form.querySelector('output')
    list.onclick=()=>{
      form.hidden=!form.hidden
      list.setAttribute('aria-expanded',String(!form.hidden))
    }
    form.oninput=()=>{result.textContent=''}
    form.onreset=()=>{form.oninput();form.hidden=true;list.setAttribute('aria-expanded','false');list.focus()}
    form.onsubmit=e=>{
      e.preventDefault()
      const {boat,ride,buffer}=form.elements
      const [h,m]=boat.value.split(':').map(Number)
      const minutes=h*60+m,travel=ride.valueAsNumber,checkin=buffer.valueAsNumber
      const total=minutes-travel-checkin,day=Math.floor(total/1440),clock=total-day*1440
      const pad=n=>String(n).padStart(2,'0')
      const date=day===0?'當天':day===-1?'前一天':`前 ${-day} 天`
      const time=`${pad(Math.floor(clock/60))}:${pad(clock%60)}`
      result.textContent=`${date} ${time} 出門
輸入　${minutes} − ${travel} − ${checkin} ＝ ${total} 分鐘
回傳　day_offset = ${day}，time = ${time}`
    }
    demo.hidden=false
  }
  for(const demo of many('.latency-demo')){
    const count=demo.querySelector('input'),chance=demo.querySelector('select')
    function calculate(){
      const n=count.valueAsNumber,p=Number(chance.value)
      // Complement of the event that every independent request finishes in time.
      const pct=100*(1-(1-p)**n)
      demo.querySelector('[data-fanout]').textContent=n
      demo.querySelector('output').value=pct.toFixed(2)+'%'
      demo.querySelector('.probability i').style.width=pct+'%'
    }
    count.oninput=chance.onchange=calculate
    calculate()
    demo.hidden=false
  }
  for(const demo of many('.replay')){
    let attempts=0,raw=[],unique=new Set()
    function run(reset=false){
      if(reset){attempts=0;raw=[];unique.clear()}
      attempts++
      for(const id of ['A','B','C']){raw.push(id);unique.add(id)}
      demo.querySelectorAll('b').forEach((el,i)=>el.textContent=[attempts,raw.length,unique.size][i])
    }
    demo.querySelector('[data-retry]').onclick=()=>run()
    demo.querySelector('[data-reset]').onclick=()=>run(true)
    run()
  }
}

// Build a concrete acceptance prompt locally, without an AI service.
for (const lab of document.querySelectorAll('.signup-lab')) {
  const get = selector => lab.querySelector(selector)
  const answer = get('[data-answer]')
  function render() {
    const separate = get('[name="sl-key"]:checked').value === 'event'
    const flag = get('[name="sl-change"]:checked').value === 'flag'
    const count = separate ? 2 : 1
    get('[data-second]').textContent = separate ? '新增' : '略過下午場'
    get('[data-third]').textContent = flag ? '待確認' : '略過餐點變更'
    get('[data-issued]').textContent = `保留 ${count} 筆報名　·　待確認 ${Number(flag)} 筆`
    answer.textContent = `請為 CSV 匯入器寫驗收測試。從空名單開始，同一信箱依序報名「上午場素食、下午場素食、上午場葷食」。依${separate ? '活動與信箱的組合' : '信箱'}去重。第二列應${separate ? '獨立保留' : '視為重複並略過'}，第三列應${flag ? '新增一筆待確認紀錄' : '略過'}。檢查最後保留 ${count} 筆報名，上午場仍是素食，待確認共 ${Number(flag)} 筆。分別列出輸入、預期結果及能讓測試失敗的錯誤實作。先不要改程式。`
    get('[role=status]').textContent = ''
  }
  get('[data-copy-brief]').onclick = async () => {
    try {
      await navigator.clipboard.writeText(answer.textContent)
      get('[role=status]').textContent = '已複製'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(answer)
      getSelection().removeAllRanges()
      getSelection().addRange(range)
      get('[role=status]').textContent = '已選取，可手動複製'
    }
  }
  lab.addEventListener('change',render)
  render()
  lab.hidden = false
}
