import {feed} from '/assets/feeds.js?v=872006310d93'
import {txo,chainRank} from '/assets/lab.js?v=b69b9494f309'
import {point, validPrice, match, payoff, risk} from './math.js?v=277659658715'
const el=id=>document.getElementById(id)
const fmt=n=>!Number.isFinite(n)?'—':n.toLocaleString('zh-TW',{maximumFractionDigits:2})
const cash=n=>`${fmt(n)} 元`
const sign=n=>n>0?'up':n<0?'down':''
const stamp=d=>[d.slice(0,4),d.slice(4,6),d.slice(6)].join('/')
const metric=(name,value,cl='')=>`<div><small>${name}</small><strong class="${cl}">${value}</strong></div>`
const csv=(file,rows)=>{
  const url=URL.createObjectURL(new Blob(['\ufeff',rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
  const a=document.createElement('a')
  a.href=url;a.download=file+'.csv';a.click()
  setTimeout(()=>URL.revokeObjectURL(url),10000)
}
const color=['#9ac1f0','#f7ca87']
// Line charts use a zero or 100% baseline and have accessible numeric equivalents.
function chart(series,base,idx,labels,desc,unit='',k=null){
  const values=[base,...series.flat()],lo=Math.min(...values),hi=Math.max(...values)
  const n=series[0].length,w=360,l=62,r=345,b=162
  const x=i=>l+i*(r-l)/(n-1), y=v=>b-(v-lo)*138/(hi-lo||1)
  const line=(x1,y1,x2,y2,dash='')=>`<line x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}" stroke="#52677e" stroke-dasharray="${dash||'none'}"/>`
  const text=(a,h,t,anchor='end')=>`<text x="${a}" y="${h}" text-anchor="${anchor}" fill="#c0d2e5" font-size="12">${t}</text>`
  const ticks=[base,hi,lo].filter((v,i,a)=>a.slice(0,i).every(p=>Math.abs(y(p)-y(v))>15))
  return `<svg class="desk-plot" viewBox="0 0 ${w} 193" role="img" aria-label="${desc}">
   ${ticks.map(v=>line(l,y(v),r,y(v),v===base?'':'3 4')+text(l-6,y(v)+4,(Math.abs(v)>=100000?fmt(v/10000)+'萬':fmt(Math.round(v)))+unit)).join('')}
   ${k==null?'':line(x(k),13,x(k),b,'4 4')}
   ${line(x(idx),14,x(idx),b,'2 3')}
   ${series.map((a,j)=>`<polyline points="${a.map((v,i)=>x(i)+','+y(v)).join(' ')}" stroke="${color[j]}" stroke-width="2.4" stroke-linejoin="round" ${j?'stroke-dasharray="6 3"':''} fill="none"/><circle cx="${x(idx)}" cy="${y(a[Math.floor(idx)]+(idx%1)*((a[Math.ceil(idx)]??a[Math.floor(idx)])-a[Math.floor(idx)]))}" r="4.5" fill="${color[j]}" stroke="#14202d" stroke-width="1.5"/>`).join('')}
   ${text(l,184,labels[0],'start')+text((l+r)/2,184,labels[1],'middle')+text(r,184,labels[2])}</svg>`
}
function practice(){
  const strikes=[[23900,178,180,58,60],[24000,118,120,98,100],[24100,68,70,148,150]]
  const ticket=el('ticket'), price=el('price'), qty=el('qty'), tif=el('tif'), terminal=el('terminal')
  const exit=el("exit-quote")
  let call,k,bid,ask,position,rest,finished,log
  function init(row=1,c=true){
    call=c
    const quote=strikes[row]
    k=quote[0];bid=quote[c?1:3];ask=quote[c?2:4]
    position=rest=finished=0;log=[];exit.value='35'
    price.value=ask;qty.value='1';tif.value='ROD';el('cost').value=0
    terminal.value=k+(c?100:-100)
    el('board').innerHTML='<small>買權賣價</small><small>履約價</small><small>賣權賣價</small>'+strikes.map(([strike,,ca,,pa],i)=>{
      const quoteButton=(v,right)=>`<button type="button" data-row="${i}" data-call="${+right}" aria-label="${strike} ${right?'買權':'賣權'} 賣價 ${v}" aria-pressed="${i===row&&c===right}">${v}</button>`
      return quoteButton(ca,true)+'<b>'+fmt(strike)+'</b>'+quoteButton(pa,false)
    }).join('')
    update()
  }
  el('board').onclick=e=>{
    const btn=e.target.closest('button')
    if(!btn||position||finished||rest)return
    init(+btn.dataset.row,btn.dataset.call==='1')
    el('board').querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
  function outcome(){
    const lots=position||finished||+qty.value
    const premium=position||finished?ask:+price.value
    const cost=+el('cost').value
    const s=+terminal.value
    const ok=el('cost').value!==''&&el('cost').validity.valid&&validPrice(premium)&&premium<=100000
    el('context').textContent=finished?'已平倉 · 假設續抱':position?'依成交價':'假設以限價成交'
    el('chosen').textContent=fmt(s)+' 點'
    if(!ok){
      el('premise').textContent='請輸入有效的權利金和 0 至 50,000 元的整數成本。'
      el('pay-chart').replaceChildren();el('pay-detail').replaceChildren();return
    }
    const calc=v=>payoff(call,k,premium,lots,v,cost)
    const {pnl,loss,breakeven,intrinsic}=calc(s)
    el('premise').textContent=`${call?'買權':'賣權'} ${fmt(k)} · ${premium} 點 × ${lots} 口 · 橫軸為最後結算價，縱軸為損益（元）。`
    const xs=[23400,24000,24600]
    // Use a regular grid for exact strike corners, and a continuous marker.
    const grid=Array.from({length:13},(_,i)=>calc(23400+100*i).pnl)
    el('pay-chart').innerHTML=chart([grid],0,(s-23400)/100,xs.map(fmt),'到期損益，虛線標示履約價','',(k-23400)/100)
    el('pay-detail').innerHTML=metric('到期損益',cash(pnl),sign(pnl))+metric('損益兩平',breakeven<0?'無法達到':fmt(breakeven)+' 點')+metric('最大損失',cash(loss))+metric('到期價值',cash(intrinsic*point*lots))
  }
  function update(){
    const closing=position>0&&!rest
    el("exit-choice").hidden=!closing
    const valid=validPrice(+price.value)&&price.validity.valid
    el('identity').textContent=`TXO 練習月 ${fmt(k)} ${call?'買權 C':'賣權 P'} · ${finished?'已平倉':closing?'賣出平倉':'買進新倉'}`
    el('book').textContent=closing?`平倉買價 ${ask+Number(exit.value)} ／ 賣價 ${ask+Number(exit.value)+2} 點`:`買價 ${bid} ／ 賣價 ${ask} 點　·　賣量 2 口`
    el('contract').disabled=!!(position||rest||finished)
    price.disabled=tif.disabled=!!(rest||finished)
    qty.disabled=!!(position||rest||finished)
    el('send').hidden=!!(rest||finished)
    el('withdraw').hidden=!rest
    el('send').textContent=closing?'模擬賣出平倉':'模擬買進新倉'
    el('send').disabled=!valid
    el('budget').textContent=!valid?'請輸入有效跳動單位。例：120 點附近每次跳 1 點。':rest?`尚有 ${rest} 口等待成交，請先撤銷剩餘委託。`:closing?`賣價下限 ${price.value} 點。賣出同到期別、同履約價、同權別的全部持倉。`:`最高權利金　${price.value} × 50 × ${qty.value} ＝ ${cash(+price.value*point*+qty.value)}，另計費稅。`
    el('book').hidden=el('budget').hidden=el('ticket').querySelector('.desk-fields').hidden=!!finished
    el('receipt').textContent=log.join('\n')||'尚未送出 · 先看賣價，再決定願意支付的上限。'
    outcome()
  }
  function prepareExit(){
    if(position&&!rest){price.value=ask+Number(exit.value);qty.value=position;tif.value='ROD'}
    update()
  }
  ticket.onsubmit=e=>{
    e.preventDefault()
    if(finished||rest||!validPrice(+price.value))return
    const buy=!position, opposite=buy?ask:ask+Number(exit.value)
    const m=match({buy,limit:+price.value,opposite,qty:+qty.value,depth:buy?2:position,tif:tif.value})
    rest=m.rest
    log.push(`${buy?'買進新倉':'賣出平倉'} · 限價 ${price.value} × ${qty.value} 口 · ${tif.value} → 成交 ${m.filled} 口${m.filled?'（'+opposite+' 點）':''}${rest?'，待成交 '+rest+' 口':''}${m.canceled?'，取消 '+m.canceled+' 口':''}`)
    if(buy)position=m.filled
    else if(m.filled){finished=position;position=0;log.push(`已無持倉。平倉損益（${opposite} − ${ask}）× 50 × ${finished} ＝ ${cash((opposite-ask)*50*finished)}，未扣費稅。`)}
    if(position&&buy)log.push(`持有 ${position} 口，已付權利金 ${cash(position*ask*50)}。`)
    if(!buy&&!m.filled)update()
    else prepareExit()
    el('receipt').scrollIntoView({block:'nearest'})
  }
  el('withdraw').onclick=()=>{log.push(`已撤銷 ${rest} 口，仍持有 ${position} 口。`);rest=0;prepareExit()}
  el('restart').onclick=()=>init()
  exit.oninput=()=>{price.value=ask+Number(exit.value)}
  ticket.oninput=update
  terminal.oninput=el('cost').oninput=outcome
  document.querySelectorAll('[data-shift]').forEach(b=>b.onclick=()=>{terminal.value=k+Number(b.dataset.shift);outcome()})
  init()
}
function ratios(rows){
  const slider=el('session')
  slider.max=slider.value=rows.length-1
  function paint(){
    const i=+slider.value,[day,pv,cv,v,po,co,o]=rows[i],label=j=>stamp(rows[j][0]).slice(5)
    el('day-label').textContent=stamp(day)
    el('ratio-chart').innerHTML=chart([rows.map(r=>r[3]),rows.map(r=>r[6])],100,i,[label(0),"",label(rows.length-1)],'實線為成交量比，虛線為未平倉比','%')
    el('ratio-data').innerHTML=`<div class="ratio-pair"><div>━　成交量比 <b>${v.toFixed(2)}%</b><p>賣權 ${fmt(pv)} ÷ 買權 ${fmt(cv)}</p></div><div>┄　未平倉比 <b>${o.toFixed(2)}%</b><p>賣權 ${fmt(po)} ÷ 買權 ${fmt(co)}</p></div></div><p class="caption">100% 代表兩種權別口數相等。交易雙方可能在避險、平倉或組合交易，不能單靠比率推論多空。</p>`
  }
  slider.oninput=paint;paint()
  el('download-pcr').onclick=()=>csv('TXO-PCR',[['date','putVolume','callVolume','volumeRatioPct','putOI','callOI','oiRatioPct'],...rows])
}
async function chain(snapshot){
  const source=snapshot.chain
  const contract=el('expiry'),sort=el('sort'),right=el('right'),search=el('strike')
  const prev=contract.value,expiries=Object.keys(source).sort()
  contract.replaceChildren(...expiries.map(v=>new Option(v,v)))
  contract.value=expiries.includes(prev)?prev:expiries.find(k=>k.length===6)||expiries[0]
  let page=0
  function render(){
    const i=+right.value
    const data=source[contract.value].filter(row=>String(row[0]).includes(search.value.trim())).map(row=>{
      const [bid,ask,last,vol,oi,settle]=row.slice(i,i+6)
      const spread=!(bid>0&&ask>=bid)?null:200*(ask-bid)/(ask+bid)
      return [row[0],bid,ask,spread,last,settle,vol,oi]
    })
    chainRank(data,i)
    const key=sort.value
    data.sort((a,b)=>key==='strike'?a[0]-b[0]:key==='spread'?(a[3]??Infinity)-(b[3]??Infinity):key==='oi'?b[7]-a[7]:b[6]-a[6])
    const pages=Math.ceil(data.length/8)
    el('chain-info').textContent=`${data.length} 筆　·　${data.filter(r=>r[3]!=null).length} 筆有雙邊報價　·　成交合計 ${fmt(data.reduce((s,r)=>s+r[6],0))} 口`
    el('contracts').innerHTML=data.slice(page*8,page*8+8).map(row=>'<tr>'+row.map((v,j)=>`<td>${fmt(v)}${j===3&&v!=null?'%':''}</td>`).join('')+'</tr>').join('')||'<tr><td colspan="8">查無履約價，請清除搜尋或換到期別。</td></tr>'
    el('page').textContent=(pages?page+1:0)+' / '+pages
    el('back-page').disabled=!page;el('next-page').disabled=page+1>=pages
    el('download-chain').disabled=!pages
    el('download-chain').onclick=()=>csv('TXO-'+snapshot.day+'-'+contract.value,[['date','series','side','strike','bid','ask','spreadPct','last','settlement','volume','oi'],...data.map(row=>[snapshot.day,contract.value,i===1?'C':'P',...row])])
  }
  for(const control of [contract,sort,right,search])control.oninput=()=>{page=0;render()}
  el('back-page').onclick=()=>{page--;render()}
  el('next-page').onclick=()=>{page++;render()}
  render()
}
export function riskSummary(items){
  const rows=items.map(a=>[a,risk(a.bars)]).filter(([,r])=>r).sort((a,b)=>a[1].worst-b[1].worst)
  const root=el('risk-summary')
  root.innerHTML=`<summary>比較回撤與波動率 · ${rows.length} 檔</summary><p>依最近最多 60 筆收盤價的最大回撤排序。各市場交易日不同，遇除權息或分割需核對還原價格。<a href="/blog/risk-drawdown/">計算方法 ↗</a></p><div class="desk-scroll" tabindex="0"><table><thead><tr><th>代號</th><th>截至</th><th>筆數</th><th>區間報酬</th><th>最大回撤</th><th>年化波動</th></tr></thead><tbody></tbody></table></div>`
  for(const [item,r] of rows){
    const tr=root.querySelector('tbody').insertRow()
    for(const v of [item.symbol,item.date,r.path.length,...[r.ret,r.worst,r.vol].map(n=>n==null?'—':fmt(n)+'%')])tr.insertCell().textContent=v
  }
}
function historyBars(id,rows,labels,series,unit){
  const top=Math.max(...rows.map(series).map(Math.abs))
  el(id).innerHTML=rows.map((row,i)=>`<div class="evidence-row"><span>${labels(row,i)}</span><span><i style="width:${Math.abs(series(row))*100/top}%;background:${series(row)<0?'#efad97':'#9ac1f0'}"></i></span><b>${fmt(series(row))} ${unit}</b></div>`).join('')
}
export function mountDesk(){
  practice()
  refreshOptions()
}
export function refreshOptions(){
  feed('options').then(o=>{
    if(!/^\d{8}$/.test(o.day)||!o.pcr.every(row=>/^\d{8}$/.test(row[0])&&row.slice(1).every(Number.isFinite))||
       !Object.entries(o.chain).every(([key,rows])=>/^\d{6}(?:[WF]\d+)?$/.test(key)&&rows.every(row=>row.every(n=>n==null||Number.isFinite(n)))))throw Error()
    ratios(o.pcr);txo(o,o.pcr);return chain(o)}).catch(()=>{el('chain-info').textContent='無法載入歷史樣本，請至期交所查詢。'})
}
let evidence
export function loadEvidence(){
  return evidence ??= fetch('/assets/evidence.json?v=258c2bba69a1', {credentials:'omit'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(({pcr,btc,jobs})=>{

    historyBars('job-bars',jobs,(_,i)=>(i+1)+' 月',r=>r[2]-r[0],'千人')
    historyBars('block-bars',btc,r=>Number(r[0]),r=>r[2],'sat')
  }).catch(()=>{evidence=undefined;for(const id of ['job-bars','block-bars'])el(id).textContent='歷史樣本載入失敗，請稍後重新整理。'})
}
