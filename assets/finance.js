const $ = selector => document.querySelector(selector);
const escape = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL = value => { try {const url=new URL(value);return ['https:','http:'].includes(url.protocol)?escape(url.href):'#';}catch{return '#'}};
const number = (value,digits=2) => typeof value==='number' && Number.isFinite(value)?value.toLocaleString('zh-TW',{maximumFractionDigits:digits}):'未提供';
const percent = value => typeof value==='number' && Number.isFinite(value)?number(value)+'%':'未提供';
const signed = value => typeof value==='number' && Number.isFinite(value)?`${value>=0?'+':''}${number(value)}%`:'未提供';
const formatTime = value => value?new Date(value).toLocaleString('zh-TW',{timeZone:'Asia/Taipei',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'未提供';
function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function saveLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
async function api(path,options){const response=await fetch((location.hostname==='tsy9542.github.io'?'https://tsy-personal-site.aptmarmot.chatgpt.site':'')+'/api/finance/'+path,options);const data=await response.json();if(!response.ok)throw new Error(data.error||'目前無法取得資料');return data}
const dateKey = (date,zone='Asia/Taipei') => new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
const dayDate = key => new Date(key+'T12:00:00Z');
const addDays = (key,count) => {const date=dayDate(key);date.setUTCDate(date.getUTCDate()+count);return date.toISOString().slice(0,10)};
const state={view:'week',anchor:dateKey(new Date()),zone:'Asia/Taipei',region:'all',kind:'all',economic:[],earnings:new Map(),feeds:[],screen:null,tab:'calendar',request:0,saved:new Set(readLocal('tsy-finance-events',[]))};
$('#calendar-date').value=state.anchor;
const dialog=$('#finance-dialog');
let dialogVersion=0;
$('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{dialogVersion++});
function openDialog(kicker,html){dialogVersion++;$('#dialog-kicker').textContent=kicker;$('#dialog-content').innerHTML=html;if(!dialog.open)dialog.showModal();$('#dialog-close').focus();return dialogVersion}
function download(name,text,type='text/plain'){const url=URL.createObjectURL(new Blob([text],{type}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function eventDay(event){return event.date?dateKey(new Date(event.date),state.zone):event.day}
const regionLabel = value => ({USD:'美國',JPY:'日本',TWD:'台灣',KRW:'韓國','美股':'美國市場'}[value]||value);
function eventTime(event){return event.date?new Date(event.date).toLocaleTimeString('zh-TW',{timeZone:state.zone,hour:'2-digit',minute:'2-digit',hour12:false}):event.kind==='earnings'?'美東日期':'時間未公布'}
function filteredEvents(){return [...state.economic,...state.earnings.values()].filter(e=>['USD','JPY','TWD','KRW','美股'].includes(e.region)&&(state.region==='all'||e.region===state.region||(state.region==='USD'&&e.region==='美股'))&&(state.kind==='all'||e.kind===state.kind||(state.kind==='saved'&&state.saved.has(e.id))))}
const eventMap = () => new Map(filteredEvents().map(e=>[e.id,e]));
function calendarRange(){
  const date=dayDate(state.anchor),year=date.getUTCFullYear(),month=date.getUTCMonth();
  if(state.view==='year')return {from:`${year}-01-01`,to:`${year}-12-31`};
  if(state.view==='month')return {from:new Date(Date.UTC(year,month,1)).toISOString().slice(0,10),to:new Date(Date.UTC(year,month+1,0)).toISOString().slice(0,10)};
  return {from:state.anchor,to:addDays(state.anchor,6)};
}
function eventButton(event){return `<button class="event-button ${event.kind==='earnings'?'earnings':''} ${event.impact==='High'?'high-impact':''}" data-event="${escape(event.id)}"><span>${state.saved.has(event.id)?'已關注 · ':''}${escape(regionLabel(event.region))} · ${eventTime(event)}</span><strong>${escape(event.title)}</strong></button>`}
// Editorial display priority only; this is not a market-cap or investment ranking.
const familiarCompanies = new Map([
  ['NVDA','NVIDIA'],['GOOGL','Google'],['GOOG','Google'],['AAPL','Apple'],
  ['MSFT','Microsoft'],['AMZN','Amazon'],['META','Meta'],['TSLA','Tesla'],
  ['TSM','台積電'],['AMD','AMD'],['AVGO','Broadcom'],['NFLX','Netflix'],
  ['ORCL','Oracle'],['ADBE','Adobe'],['CRM','Salesforce'],['INTC','Intel'],
  ['QCOM','Qualcomm'],['MU','Micron'],['PLTR','Palantir'],['DELL','Dell'],
  ['BABA','阿里巴巴'],['TCEHY','騰訊'],['SONY','Sony'],['DIS','Disney'],
  ['NKE','Nike'],['SBUX','Starbucks'],['COST','Costco'],['WMT','Walmart'],
  ['KO','Coca-Cola'],['PEP','PepsiCo'],['MCD',"McDonald's"],['V','Visa'],
  ['MA','Mastercard'],['JPM','JPMorgan'],['BAC','Bank of America'],
  ['GS','Goldman Sachs'],['BRK.B','Berkshire Hathaway'],['UNH','UnitedHealth'],
  ['LLY','Eli Lilly'],['JNJ','Johnson & Johnson'],['PFE','Pfizer'],
  ['XOM','ExxonMobil'],['CVX','Chevron'],['BA','Boeing'],['UBER','Uber'],
  ['SHOP','Shopify'],['SPOT','Spotify'],['SNOW','Snowflake'],['CRWD','CrowdStrike'],
  ['MRVL','Marvell'],['MDB','MongoDB'],['GTLB','GitLab'],['ASAN','Asana'],
  ['OKTA','Okta'],['ZS','Zscaler'],['PANW','Palo Alto Networks'],['DDOG','Datadog'],
  ['NET','Cloudflare'],['NOW','ServiceNow'],['NTAP','NetApp'],['HPE','HPE'],
  ['HPQ','HP'],['SMCI','Supermicro'],['CRDO','Credo'],['ARM','Arm'],
  ['ASML','ASML'],['AMAT','Applied Materials'],['LRCX','Lam Research'],
  ['BHP','BHP'],['RIO','Rio Tinto'],['TCOM','Trip.com'],['NIO','蔚來'],
  ['LI','理想汽車'],['XPEV','小鵬汽車'],['PDD','拼多多'],['JD','京東'],
  ['LULU','lululemon'],['ULTA','Ulta Beauty'],['TGT','Target'],['KR','Kroger'],
  ['DG','Dollar General'],['DLTR','Dollar Tree'],['BBY','Best Buy'],
  ['HD','Home Depot'],['LOW',"Lowe's"],['ZM','Zoom'],['DOCU','DocuSign'],
  ['BOX','Box'],['CPRT','Copart']
]);
const familiarOrder = new Map([...familiarCompanies.keys()].map((symbol,index)=>[symbol,index]));
function earningsCompany(event){
  const [ticker,...parts]=event.title.split(' · ');
  const symbol=String(event.symbol||ticker).trim().toUpperCase();
  const name=event.companyName||parts.join(' · ')||symbol;
  return {symbol,name,label:familiarCompanies.get(symbol)||name};
}
function sortEarnings(items){return [...items].sort((a,b)=>{
  const first=earningsCompany(a),second=earningsCompany(b);
  return (familiarOrder.get(first.symbol)??Infinity)-(familiarOrder.get(second.symbol)??Infinity)||first.symbol.localeCompare(second.symbol);
})}
function earningsCard(day,items){
  const names=[...new Set(sortEarnings(items).map(e=>earningsCompany(e).label))].slice(0,2);
  return `<button class="event-button earnings earnings-summary" data-earnings-day="${escape(day)}" aria-haspopup="dialog" aria-label="${escape(day)} 當日財報，${items.length} 家公司，查看清單"><span class="earnings-heading">當日財報 <b>${items.length} 家</b></span><strong>${names.map(escape).join('、')}</strong><span class="earnings-open">${items.length>names.length?`等 ${items.length} 家 · `:''}查看清單</span></button>`;
}
function dayCell(key,items,outside=false){
  const d=dayDate(key),today=key===dateKey(new Date(),state.zone),limit=state.view==='month'?2:4;
  const earnings=items.filter(e=>e.kind==='earnings'),other=items.filter(e=>e.kind!=='earnings');
  const visible=other.slice(0,limit-(earnings.length?1:0));
  return `<div class="calendar-day ${today?'today':''} ${outside?'outside-month':''}"><div class="day-heading"><span>${d.toLocaleDateString('zh-TW',{weekday:'short',timeZone:'UTC'})}</span><strong>${d.getUTCDate()}</strong></div>${visible.map(eventButton).join('')}${earnings.length?earningsCard(key,earnings):''}${other.length>visible.length?`<button class="event-count" data-day="${key}">另有 ${other.length-visible.length} 筆經濟事件</button>`:items.length?'':`<p class="no-events">目前資料中<br>沒有事件</p>`}</div>`;
}
function showEarningsDay(day,query=''){
  const items=sortEarnings(filteredEvents().filter(e=>e.kind==='earnings'&&eventDay(e)===day));
  openDialog('當日財報',`<h2 id="dialog-title">${escape(day)} 公司財報</h2><p class="earnings-description">${items.length} 家公司 · 美東交易所日期${state.kind==='saved'?' · 僅顯示已關注公司':''}。點選公司查看財報資訊。</p><label class="earnings-search">搜尋公司或股票代號<input id="earnings-search" type="search" placeholder="例如 NVIDIA、NVDA、Google" value="${escape(query)}" autocomplete="off"></label><p id="earnings-results" class="secondary" role="status"></p><div id="earnings-list" class="earnings-list"></div>`);
  const render=()=>{
    const query=$('#earnings-search').value.trim().toLocaleLowerCase();
    const matches=items.filter(e=>{const c=earningsCompany(e);return `${c.symbol} ${c.name} ${c.label}`.toLocaleLowerCase().includes(query)});
    $('#earnings-results').textContent=query?`符合搜尋：${matches.length} / ${items.length} 家`:`共 ${items.length} 家 · 常見企業優先，其餘依股票代號排列`;
    $('#earnings-list').innerHTML=matches.length?matches.map(e=>{const c=earningsCompany(e);return `<button class="earnings-company" data-event="${escape(e.id)}"><span class="earnings-company-title"><strong>${escape(c.label)}</strong><span>${escape(c.symbol)}${state.saved.has(e.id)?' · 已關注':''}</span></span>${c.name!==c.label?`<span class="earnings-company-name">${escape(c.name)}</span>`:''}<span class="earnings-company-forecast">預期 EPS <b>${escape(e.forecast||'未提供')}</b></span></button>`}).join(''):'<p class="empty-state">沒有符合的公司，請換個關鍵字。</p>';
    $('#earnings-list').querySelectorAll('[data-event]').forEach(button=>button.addEventListener('click',()=>{
      const currentQuery=$('#earnings-search').value;
      showEvent(items.find(e=>e.id===button.dataset.event),()=>showEarningsDay(day,currentQuery));
    }));
  };
  $('#earnings-search').addEventListener('input',render);render();
}
function renderCalendar(){
  const {from,to}=calendarRange(),events=filteredEvents();
  const grouped=new Map();for(const event of events){const day=eventDay(event);if(!grouped.has(day))grouped.set(day,[]);grouped.get(day).push(event)}
  const grid=$('#calendar-grid');grid.className='calendar-grid '+state.view;
  const year=dayDate(state.anchor).getUTCFullYear(),month=dayDate(state.anchor).getUTCMonth();
  $('#calendar-title').textContent=state.view==='year'?`${year} 年` : state.view==='month'?`${year} 年 ${month+1} 月`:`${from.replaceAll('-',' / ')} — ${to.slice(5).replace('-',' / ')}`;
  $('#calendar-date').value=state.anchor;
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===state.view)));
  if(state.view==='year'){
    grid.innerHTML=Array.from({length:12},(_,m)=>{const start=new Date(Date.UTC(year,m,1)),total=new Date(Date.UTC(year,m+1,0)).getUTCDate(),prefix=start.toISOString().slice(0,7);let cells='<span></span>'.repeat((start.getUTCDay()+6)%7);for(let d=1;d<=total;d++){const key=`${prefix}-${String(d).padStart(2,'0')}`;cells+=`<span class="${grouped.has(key)?'has-events':''}">${d}</span>`}const count=events.filter(e=>eventDay(e).startsWith(prefix)).length;return `<button class="mini-month" data-month="${prefix}-01"><h3>${m+1} 月</h3><div class="mini-grid">${cells}</div><p>${count?`${count} 筆已取得事件`:'尚無涵蓋此月的事件資料'}</p></button>`}).join('');
  }else{
    let begin=from,finish=to;
    if(state.view==='month'){begin=addDays(from,-((dayDate(from).getUTCDay()+6)%7));finish=addDays(to,6-((dayDate(to).getUTCDay()+6)%7))}
    const cells=[];for(let key=begin;key<=finish;key=addDays(key,1)){const rows=(grouped.get(key)||[]).sort((a,b)=>(a.date||'').localeCompare(b.date||''));cells.push(dayCell(key,rows,key<from||key>to))}grid.innerHTML=cells.join('');
  }
  grid.querySelectorAll('[data-event]').forEach(button=>button.addEventListener('click',()=>showEvent(eventMap().get(button.dataset.event))));
  grid.querySelectorAll('[data-earnings-day]').forEach(button=>button.addEventListener('click',()=>showEarningsDay(button.dataset.earningsDay)));
  grid.querySelectorAll('[data-day]').forEach(button=>button.addEventListener('click',()=>{const items=(grouped.get(button.dataset.day)||[]).filter(e=>e.kind!=='earnings');openDialog('當日經濟事件',`<h2 id="dialog-title">${button.dataset.day}</h2>${items.map(eventButton).join('')}`);$('#dialog-content').querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>showEvent(eventMap().get(b.dataset.event))))}));
  grid.querySelectorAll('[data-month]').forEach(button=>button.addEventListener('click',()=>{state.anchor=button.dataset.month;state.view='month';loadCalendarPeriod()}));
  const count=events.filter(e=>eventDay(e)>=from&&eventDay(e)<=to).length;
  $('#calendar-subtitle').textContent=`${count} 筆已取得事件 · ${state.zone==='Asia/Taipei'?'台北時間':state.zone==='UTC'?'UTC':'美東時間'} · 財報保留美東交易所日期`;
}
async function loadCalendarPeriod(){
  const request=++state.request;renderCalendar();
  const earningsNotice=['JPY','TWD','KRW'].includes(state.region)?`${regionLabel(state.region)}的公司財報尚未串接；目前可查看該國經濟發布時程。`:'';
  if(earningsNotice){$('#calendar-status').textContent=earningsNotice;return;}
  if(state.view==='year'){$('#calendar-status').textContent='年檢視呈現已取得的經濟事件與財報。點選月份可查詢該月財報。';return}
  $('#calendar-status').textContent='正在查詢這段期間的公司財報…';
  const {from,to}=calendarRange();
  try{const data=await api(`earnings?from=${from}&to=${to}`);data.events.forEach(e=>state.earnings.set(e.id,e));if(request!==state.request)return;renderCalendar();$('#calendar-status').textContent=data.failed.length?`${data.failed.length} 天財報資料未完成更新，已顯示其餘取得資料。`:'已讀取此期間財報。橘色邊線代表來源標記的重要經濟事件。'}catch(error){if(request===state.request)$('#calendar-status').textContent=`財報資料 ${error.message}。已取得的經濟事件仍可查看。`}
}
function eventContext(event){const title=event.original||event.title;if(/payroll|Employment Situation|非農/i.test(title))return '就業新增人數、失業率與薪資成長要一起看，也要留意前月修正。與共識的差異可能影響利率預期，價格反應仍需觀察。';if(/CPI|Consumer Price|物價/i.test(title))return '區分年增率與月增率、整體與核心數據。可對照債券殖利率與美元在公布後的變化。';if(/rate|FOMC|monetary/i.test(title))return '除了利率決定，留意聲明、預測與記者會對未來路徑的訊息。';if(event.kind==='earnings')return '比較營收、EPS、利潤率與市場共識，並追蹤管理層展望。法說會時間與連結以公司官方公告為準。';return '確認數據單位、統計期間及前期修正，再比對市場原先預期與公布後反應。'}
function showEvent(event,returnToList){
  if(!event)return;
  openDialog(event.kind==='earnings'?'公司財報':'經濟事件',`<h2 id="dialog-title">${escape(event.title)}</h2><p class="secondary">${escape(event.original||'')}</p><p>${escape(eventDay(event))} · ${escape(eventTime(event))} · ${escape(regionLabel(event.region))}</p><div class="event-values"><div><span>預期</span><strong>${escape(event.forecast||'未提供')}</strong></div><div><span>前值</span><strong>${escape(event.previous||'未提供')}</strong></div><div><span>實際</span><strong>${escape(event.actual||'未提供')}</strong></div></div><h3>觀察重點</h3><p>${eventContext(event)}</p><p class="secondary">${escape(event.note)}</p><p>來源 <a href="${safeURL(event.url)}" target="_blank" rel="noopener noreferrer">${escape(event.source)}</a>${event.ir?` · <a href="${safeURL(event.ir)}" target="_blank" rel="noopener noreferrer">官方法說會／投資人關係</a>`:''}</p><div class="event-detail-actions"><button class="quiet-button" id="save-event">${state.saved.has(event.id)?'取消關注':'關注事件'}</button><button class="quiet-button" id="export-event">加入我的行事曆</button></div>`);
  if(returnToList){const back=document.createElement('button');back.className='quiet-button earnings-back';back.textContent='返回當日公司清單';back.addEventListener('click',returnToList);$('#dialog-content').prepend(back);}
  $('#save-event').addEventListener('click',()=>{state.saved.has(event.id)?state.saved.delete(event.id):state.saved.add(event.id);saveLocal('tsy-finance-events',[...state.saved]);$('#save-event').textContent=state.saved.has(event.id)?'取消關注':'關注事件';renderCalendar()});
  $('#export-event').addEventListener('click',()=>{
    const clean=s=>String(s||'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/[,;]/g,c=>'\\'+c);
    const stamp=date=>date.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
    const start=event.date?`DTSTART:${stamp(new Date(event.date))}`:`DTSTART;VALUE=DATE:${event.day.replaceAll('-','')}`;
    const end=event.date?`DTEND:${stamp(new Date(Date.parse(event.date)+3600000))}`:`DTEND;VALUE=DATE:${addDays(event.day,1).replaceAll('-','')}`;
    download('finance-event.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//tsy//Finance calendar//ZH','BEGIN:VEVENT',`UID:${clean(event.id)}@tsy`, `DTSTAMP:${stamp(new Date())}`,start,end,`SUMMARY:${clean(event.title)}`,`DESCRIPTION:${clean(event.note+' '+event.url)}`,'END:VEVENT','END:VCALENDAR'].join('\r\n'),'text/calendar');
  });
}
$('#calendar-prev').addEventListener('click',()=>moveCalendar(-1));$('#calendar-next').addEventListener('click',()=>moveCalendar(1));
function moveCalendar(direction){const date=dayDate(state.anchor);if(state.view==='week')state.anchor=addDays(state.anchor,direction*7);else{date.setUTCDate(1);if(state.view==='month')date.setUTCMonth(date.getUTCMonth()+direction);else date.setUTCFullYear(date.getUTCFullYear()+direction);state.anchor=date.toISOString().slice(0,10)}loadCalendarPeriod()}
$('#calendar-today').addEventListener('click',()=>{state.anchor=dateKey(new Date(),state.zone);loadCalendarPeriod()});
$('#calendar-date').addEventListener('change',event=>{if(event.target.value){state.anchor=event.target.value;loadCalendarPeriod()}});
for(const name of ['region','kind','zone'])$(`#calendar-${name}`).addEventListener('change',event=>{state[name]=event.target.value;name==='region'?loadCalendarPeriod():renderCalendar()});
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{state.view=button.dataset.view;loadCalendarPeriod()}));
async function loadEconomic(){try{const data=await api('calendar');state.economic=data.events;state.feeds=data.feeds;renderCalendar();$('#calendar-coverage').textContent=data.feeds.map(feed=>`${feed.name} ${feed.ok||feed.retained?`${feed.from} 至 ${feed.to}${feed.retained?'（保留官方快照）':''}${feed.pendingDates?'；'+feed.pendingDates+' 筆日期未定，尚未列入':''}`:'暫時無法更新'}`).join(' · ')+`。取得時間 ${formatTime(data.fetchedAt)}${data.stale?'，目前顯示先前資料':''}。`}catch(error){$('#calendar-coverage').textContent=error.message}}
async function loadMarkets(){try{const data=await api('markets');$('#market-strip').innerHTML=data.items.map(m=>`<article class="market-card"><h3>${escape(m.label)}</h3><strong>${number(m.price)}${m.symbol==='^TNX'?'%':''}</strong><span class="${m.change>=0?'positive':'negative'}">${signed(m.change)}</span><small>${escape(m.date)} 收盤</small></article>`).join('')+(data.stale||data.failed?.length?`<p class="data-status">${data.stale?'目前顯示先前資料。':''}${data.failed?.length?escape(data.failed.join('、'))+' 未取得行情。':''}</p>`:'')}catch(error){$('#market-strip').innerHTML=`<p class="error-state">${escape(error.message)}</p>`}}
const signalLabel = item => item.signal==='high'?'252 日新高':item.signal==='low'?'252 日新低':item.price>item.ma20&&item.price>item.ma60?'均線之上':'追蹤中';
function sparkline(bars){const values=bars.slice(-60).map(b=>b.close),min=Math.min(...values),range=Math.max(...values)-min||1;return `<svg class="mini-chart" viewBox="0 0 280 65" role="img" aria-label="最近 60 個交易日收盤走勢"><polyline fill="none" stroke="#5b95c1" stroke-width="1.8" points="${values.map((n,i)=>`${i/(values.length-1)*280},${60-(n-min)/range*55}`).join(' ')}"/></svg>`}
function renderSignals(){if(!state.screen)return;const filter=$('#signal-filter').value;let items=state.screen.items.filter(i=>filter==='all'||i.signal===filter||i.market===filter||(filter==='trend'&&i.price>i.ma20&&i.price>i.ma60));$('#signals-summary').innerHTML=`<span><strong>${state.screen.items.length}</strong>檔已更新</span><span><strong>${state.screen.items.filter(i=>i.signal==='high').length}</strong>收盤新高</span><span><strong>${state.screen.items.filter(i=>i.signal==='low').length}</strong>收盤新低</span>`;$('#signals-grid').innerHTML=items.length?items.map(item=>`<button class="signal-card" data-stock="${escape(item.symbol)}"><div class="signal-card-header"><div><h3>${escape(item.symbol)}</h3><small>${escape(item.label)}</small></div><span class="signal-badge ${item.signal}">${signalLabel(item)}</span></div><div class="signal-price">${number(item.price)}<span class="${item.change>=0?'positive':'negative'}">${signed(item.change)}</span></div>${sparkline(item.bars)}<div class="signal-facts"><span>${escape(item.date)} · ${escape(item.currency)}</span><span>量比 ${number(item.volumeRatio)}×</span></div></button>`).join(''):'<div class="empty-state">這次更新中沒有符合條件的標的。可切回「全部觀察名單」查看。</div>';$('#signals-grid').querySelectorAll('[data-stock]').forEach(b=>b.addEventListener('click',()=>showStock(state.screen.items.find(i=>i.symbol===b.dataset.stock))))}
async function loadSignals(){try{const data=await api('screen');state.screen=data;renderSignals();$('#signals-status').textContent=`取得時間 ${formatTime(data.fetchedAt)} · ${data.items.length}/${data.universe.length} 檔 · ${data.stale?'來源更新失敗，顯示先前資料':'個股日期依交易所顯示'}${data.failed.length?' · 未取得 '+data.failed.join('、'):''}`}catch(error){$('#signals-status').textContent=error.message;$('#signals-grid').innerHTML='<p class="error-state">目前無法取得個股日線，請稍後按「更新資料」重試。</p>'}}
$('#signal-filter').addEventListener('change',renderSignals);
function showStock(stock){
  const version=openDialog(`${stock.market} · ${stock.date} 收盤`,`<h2 id="dialog-title">${escape(stock.symbol)} ${escape(stock.label)}</h2><p>${number(stock.price)} ${escape(stock.currency)} · <span class="${stock.change>=0?'positive':'negative'}">${signed(stock.change)}</span> · ${signalLabel(stock)}</p><div class="chart-switch"><button data-range="60" aria-pressed="true">3 個月</button><button data-range="252" aria-pressed="false">1 年</button></div><div class="chart-wrap"><canvas id="stock-chart" aria-label="個股日線與移動平均線" role="img"></canvas><div class="chart-readout" id="chart-readout">移動游標可查看當日日線數值。</div></div><div class="chart-legend"><span>藍色線 · 收盤價</span><span>金色線 · SMA20</span><span>紫色線 · SMA60</span></div><div class="stock-metrics"><div><small>20 日均線</small><strong>${number(stock.ma20)}</strong></div><div><small>60 日均線</small><strong>${number(stock.ma60)}</strong></div><div><small>20 日量比</small><strong>${number(stock.volumeRatio)}×</strong></div></div><p>${stock.signal==='high'?'最新收盤價突破前 252 日收盤高點。可進一步查證營運展望、催化事件與量能是否支持。':stock.signal==='low'?'最新收盤價跌破前 252 日收盤低點。可檢查獲利預期、產業風險與公司公告。':stock.price>stock.ma20&&stock.price>stock.ma60?'價格位於 20 與 60 日均線之上，接著確認基本面與事件能否支持趨勢。':'價格尚未同時站上兩條均線，可配合財報與量能持續觀察。'}</p><div id="stock-fundamentals"><p class="loading-state">讀取財務比率與相關消息…</p></div><p class="secondary">來源 <a href="${safeURL(stock.source)}" target="_blank" rel="noopener noreferrer">Yahoo Finance 日線</a></p>`);
  let range=60;
  const draw=()=>drawChart(stock,range);
  draw();document.querySelectorAll('[data-range]').forEach(button=>button.addEventListener('click',()=>{range=+button.dataset.range;document.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));draw()}));
  api(`stock?symbol=${encodeURIComponent(stock.symbol)}`).then(data=>{
    if(version!==dialogVersion)return;
    const f=data.financial;
    $('#stock-fundamentals').innerHTML=`<h3>基本面驗證</h3>${f?`<p class="secondary">季度截止 ${escape(f.period)} · Nasdaq</p><div class="stock-metrics"><div><small>營收季增率</small><strong>${signed(f.revenueQoQ)}</strong></div><div><small>毛利率</small><strong>${percent(f.grossMargin)}</strong></div><div><small>營業利益率</small><strong>${percent(f.operatingMargin)}</strong></div></div><a href="${safeURL(f.url)}" target="_blank" rel="noopener noreferrer">查看財務報表</a>`:'<p>此來源尚未提供財務比率，可前往公司官方公告查證。</p>'}${data.ir?`<p><a href="${safeURL(data.ir)}" target="_blank" rel="noopener noreferrer">公司法說會與投資人關係</a></p>`:''}<h3>可能相關的消息</h3><p class="secondary">消息與價格可能同時出現，需再確認發布時間與實際影響。取得時間 ${formatTime(data.fetchedAt)}${data.stale?'，目前顯示先前資料':''}。</p>${data.news.length?data.news.map(n=>`<div class="news-item"><a href="${safeURL(n.url)}" target="_blank" rel="noopener noreferrer">${escape(n.title)}</a><small>${escape(n.publisher)} · ${formatTime(n.date)}</small></div>`).join(''):'<p>目前沒有取得與此代碼相關的消息。</p>'}`;
  }).catch(error=>{if(version===dialogVersion)$('#stock-fundamentals').innerHTML=`<p class="error-state">${escape(error.message)}</p>`});
}
function drawChart(stock,count){
  const canvas=$('#stock-chart'),context=canvas.getContext('2d');if(!context)return;
  const width=canvas.clientWidth||600,height=280,ratio=window.devicePixelRatio||1;canvas.width=width*ratio;canvas.height=height*ratio;context.scale(ratio,ratio);
  const all=stock.bars,offset=Math.max(0,all.length-count),bars=all.slice(offset);
  // Explicit series keeps null warm-up points out of scale calculations.
  const closes=bars.map(b=>b.close),ma=period=>bars.map((_,i)=>{const end=offset+i+1;return end>=period?all.slice(end-period,end).reduce((s,b)=>s+b.close,0)/period:null});
  const lines=[closes,ma(20),ma(60)],values=lines.flat().filter(v=>v!==null),min=Math.min(...values)*.98,max=Math.max(...values)*1.02;
  const left=60,right=15,top=14,bottom=30,x=i=>left+i/(bars.length-1)*(width-left-right),y=v=>top+(max-v)/(max-min||1)*(height-top-bottom);
  function paint(index=null){context.clearRect(0,0,width,height);context.font='12px "GenSen Rounded TW", sans-serif';context.fillStyle='#7891a7';context.strokeStyle='#e6eef5';context.lineWidth=1;for(let i=0;i<4;i++){const value=min+(max-min)*i/3,yy=y(value);context.beginPath();context.moveTo(left,yy);context.lineTo(width-right,yy);context.stroke();context.fillText(number(value),2,yy+4)}['#397fb7','#c09b57','#9690bb'].forEach((color,line)=>{context.strokeStyle=color;context.lineWidth=line===0?2:1.3;context.beginPath();let started=false;lines[line].forEach((value,i)=>{if(value===null)return;if(!started){context.moveTo(x(i),y(value));started=true}else context.lineTo(x(i),y(value))});context.stroke()});context.fillText(dateKey(new Date(bars[0].time*1000),'UTC').slice(5),left,height-6);context.fillText(dateKey(new Date(bars.at(-1).time*1000),'UTC').slice(5),width-57,height-6);if(index!==null){context.strokeStyle='#93b3cc';context.setLineDash([3,3]);context.beginPath();context.moveTo(x(index),top);context.lineTo(x(index),height-bottom);context.stroke();context.setLineDash([])}}
  paint();canvas.onpointermove=event=>{const rect=canvas.getBoundingClientRect(),index=Math.max(0,Math.min(bars.length-1,Math.round(((event.clientX-rect.left)-left)/(width-left-right)*(bars.length-1))));paint(index);const b=bars[index];$('#chart-readout').textContent=`${dateKey(new Date(b.time*1000),'UTC')}　開 ${number(b.open)}　高 ${number(b.high)}　低 ${number(b.low)}　收 ${number(b.close)}　量 ${number(b.volume,0)}`};canvas.onpointerleave=()=>paint();
}
async function loadBitcoin(){
  try{const data=await api('bitcoin');const cards=[
    ['比特幣價格',data.price?.USD,'USD','美元報價，搭配來源時間閱讀。',data.price?.time?new Date(data.price.time*1000).toISOString():null],
    ['網路算力',data.hashrate?.currentHashrate?data.hashrate.currentHashrate/1e18:null,'EH/s','估算全網計算能力，反映挖礦安全投入。'],
    ['挖礦難度',data.hashrate?.currentDifficulty?data.hashrate.currentDifficulty/1e12:null,'T','難度會隨區塊產出速度週期調整。'],
    ['預估下次難度變化',data.difficulty?.difficultyChange,'%','依目前區塊速度推估，隨後續區塊持續變動。'],
    ['優先交易費率',data.fees?.fastestFee,'sat/vB','費率反映即時區塊空間需求，非交易金額比例。'],
    ['恐懼與貪婪',data.sentiment?Number(data.sentiment.value):null,'/100','情緒指標作為背景資訊，搭配價格與鏈上數據閱讀。',data.sentiment?new Date(+data.sentiment.timestamp*1000).toISOString():null]
  ];$('#bitcoin-grid').innerHTML=cards.map(([title,value,unit,description,time])=>`<article class="btc-card"><h3>${title}</h3><strong>${number(value)}</strong><span class="unit">${value===null||value===undefined?'':unit}</span><p>${description}</p>${time?`<small>來源時間 ${formatTime(time)}</small>`:''}</article>`).join('');$('#bitcoin-status').textContent=`取得時間 ${formatTime(data.fetchedAt)} · mempool.space / Alternative.me${data.stale?' · 目前顯示先前資料':''}${data.failed.length?' · 部分來源尚未取得':''}`}catch(error){$('#bitcoin-status').textContent=error.message;$('#bitcoin-grid').innerHTML='<p class="error-state">目前無法讀取比特幣資料，請稍後更新。</p>'}
}
const tabButtons=[...document.querySelectorAll('[data-tab]')];
function selectTab(button){state.tab=button.dataset.tab;tabButtons.forEach(b=>{const selected=b===button;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;$(`#panel-${b.dataset.tab}`).hidden=!selected});if(state.tab==='signals'&&!state.screen)loadSignals();if(state.tab==='bitcoin'&&!$('#bitcoin-grid').children.length)loadBitcoin()}
tabButtons.forEach((button,index)=>{button.addEventListener('click',()=>selectTab(button));button.addEventListener('keydown',event=>{let target=index;if(event.key==='ArrowRight')target=(index+1)%tabButtons.length;else if(event.key==='ArrowLeft')target=(index-1+tabButtons.length)%tabButtons.length;else if(event.key==='Home')target=0;else if(event.key==='End')target=tabButtons.length-1;else return;event.preventDefault();selectTab(tabButtons[target]);tabButtons[target].focus()})});
const form=$('#research-form'),savedNotes=readLocal('tsy-research-notes',{});
for(const input of form.elements){if(input.name)input.value=savedNotes[input.name]||''}
form.addEventListener('submit',event=>event.preventDefault());
form.addEventListener('input',()=>{const data=Object.fromEntries(new FormData(form));const ok=saveLocal('tsy-research-notes',data);$('#notes-status').textContent=ok?'已儲存在目前瀏覽器。':'瀏覽器無法儲存，請匯出筆記保留內容。'});
$('#export-notes').addEventListener('click',()=>{const data=Object.fromEntries(new FormData(form));download('金融研究筆記.md',`# ${data.subject||'研究筆記'}\n\n${[['business','商業模式與成長來源'],['evidence','財務驗證與估值假設'],['catalyst','市場反應與催化事件'],['risk','反證與重新評估條件']].map(([key,title])=>`## ${title}\n\n${data[key]||''}`).join('\n\n')}\n`)});
api('access').then(({owner})=>{
  if(owner){$('#owner-login').hidden=true;$('#refresh-finance').hidden=false}
}).catch(()=>{})
$('#refresh-finance').addEventListener('click',async()=>{const button=$('#refresh-finance');button.disabled=true;$('#refresh-status').textContent='更新資料中…';const sections=state.tab==='calendar'?['calendar','markets']:state.tab==='signals'?['screen','markets']:state.tab==='bitcoin'?['bitcoin','markets']:['markets'];try{const results=await Promise.all(sections.map(section=>api(`refresh?section=${section}`,{method:'POST',headers:{'X-Finance-Write':'1'}})));await loadMarkets();if(state.tab==='calendar'){await loadEconomic();await loadCalendarPeriod()}if(state.tab==='signals')await loadSignals();if(state.tab==='bitcoin')await loadBitcoin();$('#refresh-status').textContent=results.some(r=>r.stale)?'部分來源無法更新，保留先前資料。':'已更新可取得的資料。'}catch(error){$('#refresh-status').textContent=error.message}finally{button.disabled=false}});
renderCalendar();loadMarkets();loadEconomic();loadCalendarPeriod();
