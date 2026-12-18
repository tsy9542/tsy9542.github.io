import {mountDesk, riskSummary} from './desk.js'
const $ = selector => document.querySelector(selector);
const escape = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL = value => { try {const url=new URL(value);return ['https:','http:'].includes(url.protocol)?escape(url.href):'#';}catch{return '#'}};
const number = (value,digits=2) => typeof value==='number' && Number.isFinite(value)?value.toLocaleString('en-US',{maximumFractionDigits:digits}):'N/A';
const percent = value => typeof value==='number' && Number.isFinite(value)?number(value)+'%':'N/A';
const signed = value => typeof value==='number' && Number.isFinite(value)?`${value>=0?'+':''}${number(value)}%`:'N/A';
const formatTime = value => value?new Date(value).toLocaleString('en-US',{timeZone:'Asia/Taipei',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'N/A';
function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function saveLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
async function api(path){
  const base=location.hostname==='tsy9542.github.io'?'https://tsy-personal-site.aptmarmot.chatgpt.site':'';
  let response,data;
  try{
    response=await fetch(base+'/api/finance/'+path,{credentials:'omit'});
    data=await response.json();
  }catch{
    throw new Error('Unable to load market data, refresh later. ');
  }
  if(!response.ok)throw new Error(data.error||'Data unavailable');
  return data;
}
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
const regionLabel = value => ({USD:'United States',JPY:'Japan',TWD:'Taiwan',KRW:'South Korea','\u7f8e\u80a1':'US market'}[value]||value);
function eventTime(event){return event.date?new Date(event.date).toLocaleTimeString('en-US',{timeZone:state.zone,hour:'2-digit',minute:'2-digit',hour12:false}):event.kind==='earnings'?'US Eastern date':'Time pending'}
function filteredEvents(){return [...state.economic,...state.earnings.values()].filter(e=>['USD','JPY','TWD','KRW','\u7f8e\u80a1'].includes(e.region)&&(state.region==='all'||e.region===state.region||(state.region==='USD'&&e.region==='\u7f8e\u80a1'))&&(state.kind==='all'||e.kind===state.kind||(state.kind==='saved'&&state.saved.has(e.id))))}
const eventMap = () => new Map(filteredEvents().map(e=>[e.id,e]));
function calendarRange(){
  const date=dayDate(state.anchor),year=date.getUTCFullYear(),month=date.getUTCMonth();
  if(state.view==='year')return {from:`${year}-01-01`,to:`${year}-12-31`};
  if(state.view==='month')return {from:new Date(Date.UTC(year,month,1)).toISOString().slice(0,10),to:new Date(Date.UTC(year,month+1,0)).toISOString().slice(0,10)};
  return {from:state.anchor,to:addDays(state.anchor,6)};
}
function eventButton(event){return `<button class="event-button ${event.kind==='earnings'?'earnings':''} ${event.impact==='High'?'high-impact':''}" data-event="${escape(event.id)}"><span>${state.saved.has(event.id)?'Saved · ':''}${escape(regionLabel(event.region))} · ${eventTime(event)}</span><strong>${escape(event.original || event.title)}</strong></button>`}
// Editorial display priority only; this is not a market-cap or investment ranking.
const familiarCompanies = new Map([
  ['NVDA','NVIDIA'],['GOOGL','Google'],['GOOG','Google'],['AAPL','Apple'],
  ['MSFT','Microsoft'],['AMZN','Amazon'],['META','Meta'],['TSLA','Tesla'],
  ['TSM','TSMC'],['AMD','AMD'],['AVGO','Broadcom'],['NFLX','Netflix'],
  ['ORCL','Oracle'],['ADBE','Adobe'],['CRM','Salesforce'],['INTC','Intel'],
  ['QCOM','Qualcomm'],['MU','Micron'],['PLTR','Palantir'],['DELL','Dell'],
  ['BABA','Alibaba'],['TCEHY','Tencent'],['SONY','Sony'],['DIS','Disney'],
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
  ['BHP','BHP'],['RIO','Rio Tinto'],['TCOM','Trip.com'],['NIO','NIO'],
  ['LI','Li Auto'],['XPEV','XPeng'],['PDD','PDD'],['JD','JD.com'],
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
  return `<button class="event-button earnings earnings-summary" data-earnings-day="${escape(day)}" aria-haspopup="dialog" aria-label="${escape(day)} Earnings, ${items.length} companies, View list"><span class="earnings-heading">Earnings <b>${items.length} companies</b></span><strong>${names.map(escape).join(', ')}</strong><span class="earnings-open">${items.length>names.length?`and others ${items.length} companies · `:''}View list</span></button>`;
}
function dayCell(key,items,outside=false){
  const d=dayDate(key),today=key===dateKey(new Date(),state.zone),limit=state.view==='month'?2:4;
  const earnings=items.filter(e=>e.kind==='earnings'),other=items.filter(e=>e.kind!=='earnings');
  const visible=other.slice(0,limit-(earnings.length?1:0));
  return `<div class="calendar-day ${today?'today':''} ${outside?'outside-month':''}"><div class="day-heading"><span>${d.toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'})}</span><strong>${d.getUTCDate()}</strong></div>${visible.map(eventButton).join('')}${earnings.length?earningsCard(key,earnings):''}${other.length>visible.length?`<button class="event-count" data-day="${key}">Plus ${other.length-visible.length} economic releases</button>`:items.length?'':`<p class="no-events">In this dataset<br>No events</p>`}</div>`;
}
function showEarningsDay(day,query=''){
  const items=sortEarnings(filteredEvents().filter(e=>e.kind==='earnings'&&eventDay(e)===day));
  openDialog('Earnings',`<h2 id="dialog-title">${escape(day)} Earnings</h2><p class="earnings-description">${items.length} companies · US Eastern date${state.kind==='saved'?' · Saved companies only':''}. Select a company for details. </p><label class="earnings-search">Search by company or ticker<input id="earnings-search" type="search" placeholder="e.g. NVIDIA, NVDA, Google" value="${escape(query)}" autocomplete="off"></label><p id="earnings-results" class="secondary" role="status"></p><div id="earnings-list" class="earnings-list"></div>`);
  const render=()=>{
    const query=$('#earnings-search').value.trim().toLocaleLowerCase();
    const matches=items.filter(e=>{const c=earningsCompany(e);return `${c.symbol} ${c.name} ${c.label}`.toLocaleLowerCase().includes(query)});
    $('#earnings-results').textContent=query?`Matches: ${matches.length} / ${items.length} companies`:`Total ${items.length} companies · Popular companies first, others by ticker`;
    $('#earnings-list').innerHTML=matches.length?matches.map(e=>{const c=earningsCompany(e);return `<button class="earnings-company" data-event="${escape(e.id)}"><span class="earnings-company-title"><strong>${escape(c.label)}</strong><span>${escape(c.symbol)}${state.saved.has(e.id)?' · Saved':''}</span></span>${c.name!==c.label?`<span class="earnings-company-name">${escape(c.name)}</span>`:''}<span class="earnings-company-forecast">Forecast EPS <b>${escape(e.forecast||'N/A')}</b></span></button>`}).join(''):'<p class="empty-state">No matches, try another term. </p>';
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
  $('#calendar-title').textContent=state.view==='year'?`${year}` : state.view==='month'?`${year} / ${month+1}`:`${from.replaceAll('-',' / ')} — ${to.slice(5).replace('-',' / ')}`;
  $('#calendar-date').value=state.anchor;
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===state.view)));
  if(state.view==='year'){
    grid.innerHTML=Array.from({length:12},(_,m)=>{const start=new Date(Date.UTC(year,m,1)),total=new Date(Date.UTC(year,m+1,0)).getUTCDate(),prefix=start.toISOString().slice(0,7);let cells='<span></span>'.repeat((start.getUTCDay()+6)%7);for(let d=1;d<=total;d++){const key=`${prefix}-${String(d).padStart(2,'0')}`;cells+=`<span class="${grouped.has(key)?'has-events':''}">${d}</span>`}const count=events.filter(e=>eventDay(e).startsWith(prefix)).length;return `<button class="mini-month" data-month="${prefix}-01"><h3>${start.toLocaleDateString('en-US',{month:'long',timeZone:'UTC'})}</h3><div class="mini-grid">${cells}</div><p>${count?`${count} events loaded`:'No events available for this month'}</p></button>`}).join('');
  }else{
    let begin=from,finish=to;
    if(state.view==='month'){begin=addDays(from,-((dayDate(from).getUTCDay()+6)%7));finish=addDays(to,6-((dayDate(to).getUTCDay()+6)%7))}
    const cells=[];for(let key=begin;key<=finish;key=addDays(key,1)){const rows=(grouped.get(key)||[]).sort((a,b)=>(a.date||'').localeCompare(b.date||''));cells.push(dayCell(key,rows,key<from||key>to))}grid.innerHTML=cells.join('');
  }
  grid.querySelectorAll('[data-event]').forEach(button=>button.addEventListener('click',()=>showEvent(eventMap().get(button.dataset.event))));
  grid.querySelectorAll('[data-earnings-day]').forEach(button=>button.addEventListener('click',()=>showEarningsDay(button.dataset.earningsDay)));
  grid.querySelectorAll('[data-day]').forEach(button=>button.addEventListener('click',()=>{const items=(grouped.get(button.dataset.day)||[]).filter(e=>e.kind!=='earnings');openDialog('Economic releases',`<h2 id="dialog-title">${button.dataset.day}</h2>${items.map(eventButton).join('')}`);$('#dialog-content').querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>showEvent(eventMap().get(b.dataset.event))))}));
  grid.querySelectorAll('[data-month]').forEach(button=>button.addEventListener('click',()=>{state.anchor=button.dataset.month;state.view='month';loadCalendarPeriod()}));
  const count=events.filter(e=>eventDay(e)>=from&&eventDay(e)<=to).length;
  $('#calendar-subtitle').textContent=`${count} events loaded · ${state.zone==='Asia/Taipei'?'Taipei time':state.zone==='UTC'?'UTC':'US Eastern'} · earnings use US Eastern dates`;
}
async function loadCalendarPeriod(){
  const request=++state.request;renderCalendar();
  const earningsNotice=['JPY','TWD','KRW'].includes(state.region)?`${regionLabel(state.region)}earnings are not yet available; economic releases are available. `:'';
  if(earningsNotice){$('#calendar-status').textContent=earningsNotice;return;}
  if(state.view==='year'){$('#calendar-status').textContent='Year view shows saved data. select a month to load earnings. ';return}
  $('#calendar-status').textContent='Loading earnings for this period…';
  const {from,to}=calendarRange();
  try{const data=await api(`earnings?from=${from}&to=${to}`);data.events.forEach(e=>state.earnings.set(e.id,e));if(request!==state.request)return;renderCalendar();$('#calendar-status').textContent=data.failed.length?`${data.failed.length} days incomplete, showing available data. `:'Earnings loaded. Orange borders mark high-impact releases. '}catch(error){if(request===state.request)$('#calendar-status').textContent=`Earnings data ${error.message}. saved releases are still available. `}
}
function eventContext(event){const title=event.original||event.title;if(/payroll|Employment Situation|Payrolls/i.test(title))return 'Check job gains, unemployment and wage growth together, including prior revisions. surprises may shift rate expectations, check the price response separately. ';if(/CPI|Consumer Price|Prices/i.test(title))return 'Separate annual and monthly changes, and headline and core figures. check yields and the dollar after release. ';if(/rate|FOMC|monetary/i.test(title))return 'Alongside the rate decision, review the statement, projections and press conference for guidance. ';if(event.kind==='earnings')return 'Compare revenue, EPS, margins and consensus, then check guidance. verify call details with the company. ';return 'Check units, period and prior revisions, then compare forecasts with reactions. '}
function showEvent(event,returnToList){
  if(!event)return;
  openDialog(event.kind==='earnings'?'Earnings':'Economic releases',`<h2 id="dialog-title">${escape(event.original || event.title)}</h2><p class="secondary">${escape(event.original||'')}</p><p>${escape(eventDay(event))} · ${escape(eventTime(event))} · ${escape(regionLabel(event.region))}</p><div class="event-values"><div><span>Forecast</span><strong>${escape(event.forecast||'N/A')}</strong></div><div><span>Previous</span><strong>${escape(event.previous||'N/A')}</strong></div><div><span>Actual</span><strong>${escape(event.actual||'N/A')}</strong></div></div><h3>What to watch</h3><p>${eventContext(event)}</p><p class="secondary">${escape(event.note)}</p><p>Source <a href="${safeURL(event.url)}" target="_blank" rel="noopener noreferrer">${escape(event.source)}</a>${event.ir?` · <a href="${safeURL(event.ir)}" target="_blank" rel="noopener noreferrer">Earnings call／Investor relations</a>`:''}</p><div class="event-detail-actions"><button class="quiet-button" id="save-event">${state.saved.has(event.id)?'Unsave':'Save'}</button><button class="quiet-button" id="export-event">Add to calendar</button></div>`);
  if(returnToList){const back=document.createElement('button');back.className='quiet-button earnings-back';back.textContent='Back to companies';back.addEventListener('click',returnToList);$('#dialog-content').prepend(back);}
  $('#save-event').addEventListener('click',()=>{state.saved.has(event.id)?state.saved.delete(event.id):state.saved.add(event.id);saveLocal('tsy-finance-events',[...state.saved]);$('#save-event').textContent=state.saved.has(event.id)?'Unsave':'Save';renderCalendar()});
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
async function loadEconomic(){try{const data=await api('calendar');state.economic=data.events;state.feeds=data.feeds;renderCalendar();$('#calendar-coverage').textContent=data.feeds.map(feed=>`${feed.name} ${feed.ok||feed.retained?`${feed.from} to ${feed.to}${feed.retained?' (Official snapshot)':''}${feed.pendingDates?'; '+feed.pendingDates+' undated, excluded':''}`:'Update unavailable'}`).join(' · ')+`. Retrieved ${formatTime(data.fetchedAt)}${data.stale?', showing cached data':''}. `}catch(error){$('#calendar-coverage').textContent=error.message}}
async function loadMarkets(){try{const data=await api('markets');$('#market-strip').innerHTML=data.items.map(m=>`<article class="market-card"><h3>${escape(m.symbol || m.label)}</h3><strong>${number(m.price)}${m.symbol==='^TNX'?'%':''}</strong><span class="${m.change>=0?'positive':'negative'}">${signed(m.change)}</span><small>${escape(m.date)} Close</small></article>`).join('')+(data.stale||data.failed?.length?`<p class="data-status">${data.stale?'showing cached data. ':''}${data.failed?.length?escape(data.failed.join(', '))+' No quotes. ':''}</p>`:'')}catch(error){$('#market-strip').innerHTML=`<p class="error-state">${escape(error.message)}</p>`}}
const signalLabel = item => item.signal==='high'?'252 -day high':item.signal==='low'?'252 -day low':item.price>item.ma20&&item.price>item.ma60?'Above averages':'Watching';
function sparkline(bars){const values=bars.slice(-60).map(b=>b.close),min=Math.min(...values),range=Math.max(...values)-min||1;return `<svg class="mini-chart" viewBox="0 0 280 65" role="img" aria-label="Last 60 sessions"><polyline fill="none" stroke="#5b95c1" stroke-width="1.8" points="${values.map((n,i)=>`${i/(values.length-1)*280},${60-(n-min)/range*55}`).join(' ')}"/></svg>`}
function renderSignals(){if(!state.screen)return;const filter=$('#signal-filter').value;let items=state.screen.items.filter(i=>filter==='all'||i.signal===filter||i.market===filter||(filter==='trend'&&i.price>i.ma20&&i.price>i.ma60));$('#signals-summary').innerHTML=`<span><strong>${state.screen.items.length}</strong>updated</span><span><strong>${state.screen.items.filter(i=>i.signal==='high').length}</strong>Closing high</span><span><strong>${state.screen.items.filter(i=>i.signal==='low').length}</strong>Closing low</span>`;riskSummary(items);$('#signals-grid').innerHTML=items.length?items.map(item=>`<button class="signal-card" data-stock="${escape(item.symbol)}"><div class="signal-card-header"><div><h3>${escape(item.symbol)}</h3><small>${escape(item.label)}</small></div><span class="signal-badge ${item.signal}">${signalLabel(item)}</span></div><div class="signal-price">${number(item.price)}<span class="${item.change>=0?'positive':'negative'}">${signed(item.change)}</span></div>${sparkline(item.bars)}<div class="signal-facts"><span>${escape(item.date)} · ${escape(item.currency)}</span><span>Rel. volume ${number(item.volumeRatio)}×</span></div></button>`).join(''):'<div class="empty-state">No symbols matched. try「Watchlist」to see. </div>';$('#signals-grid').querySelectorAll('[data-stock]').forEach(b=>b.addEventListener('click',()=>showStock(state.screen.items.find(i=>i.symbol===b.dataset.stock))))}
async function loadSignals(){try{const data=await api('screen');state.screen=data;renderSignals();$('#signals-status').textContent=`Retrieved ${formatTime(data.fetchedAt)} · ${data.items.length}/${data.universe.length} stocks · ${data.stale?'Update failed, showing cached data':'dates follow each exchange'}${data.failed.length?' · N/A '+data.failed.join(', '):''}`}catch(error){$('#signals-status').textContent=error.message;$('#signals-grid').innerHTML='<p class="error-state">Daily prices unavailable, please choose「Refresh」to retry. </p>'}}
$('#signal-filter').addEventListener('change',renderSignals);
function showStock(stock){
  const version=openDialog(`${stock.market} · ${stock.date} Close`,`<h2 id="dialog-title">${escape(stock.symbol)} ${escape(stock.label)}</h2><p>${number(stock.price)} ${escape(stock.currency)} · <span class="${stock.change>=0?'positive':'negative'}">${signed(stock.change)}</span> · ${signalLabel(stock)}</p><div class="chart-switch"><button data-range="60" aria-pressed="true">3 months</button><button data-range="252" aria-pressed="false">1 Year</button></div><div class="chart-wrap"><canvas id="stock-chart" aria-label="Price and moving averages" role="img"></canvas><div class="chart-readout" id="chart-readout">Hover for daily values. </div></div><div class="chart-legend"><span>Blue · Close</span><span>Gold · SMA20</span><span>Purple · SMA60</span></div><div class="stock-metrics"><div><small>20 -day SMA</small><strong>${number(stock.ma20)}</strong></div><div><small>60 -day SMA</small><strong>${number(stock.ma60)}</strong></div><div><small>20 -day rel. volume</small><strong>${number(stock.volumeRatio)}×</strong></div></div><p>${stock.signal==='high'?'Close exceeded the prior 252 -day high. check guidance, catalysts and volume. ':stock.signal==='low'?'Close fell below the prior 252 -day low. check earnings expectations, industry risks and announcements. ':stock.price>stock.ma20&&stock.price>stock.ma60?'Above the 20 and 60 -day averages, check fundamentals and events. ':'Price is not above both averages, watch earnings and volume. '}</p><div id="stock-fundamentals"><p class="loading-state">Loading ratios and news…</p></div><p class="secondary">Source <a href="${safeURL(stock.source)}" target="_blank" rel="noopener noreferrer">Yahoo Finance Daily</a></p>`);
  let range=60;
  const draw=()=>drawChart(stock,range);
  draw();document.querySelectorAll('[data-range]').forEach(button=>button.addEventListener('click',()=>{range=+button.dataset.range;document.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));draw()}));
  api(`stock?symbol=${encodeURIComponent(stock.symbol)}`).then(data=>{
    if(version!==dialogVersion)return;
    const f=data.financial;
    $('#stock-fundamentals').innerHTML=`<h3>Fundamentals</h3>${f?`<p class="secondary">Quarter ended ${escape(f.period)} · Nasdaq</p><div class="stock-metrics"><div><small>Revenue QoQ</small><strong>${signed(f.revenueQoQ)}</strong></div><div><small>Gross margin</small><strong>${percent(f.grossMargin)}</strong></div><div><small>Operating margin</small><strong>${percent(f.operatingMargin)}</strong></div></div><a href="${safeURL(f.url)}" target="_blank" rel="noopener noreferrer">Statements</a>`:'<p>Ratios unavailable, check official filings. </p>'}${data.ir?`<p><a href="${safeURL(data.ir)}" target="_blank" rel="noopener noreferrer">Earnings calls and investor relations</a></p>`:''}<h3>Related news</h3><p class="secondary">News and prices can coincide, check timing before inferring an effect. Retrieved ${formatTime(data.fetchedAt)}${data.stale?', showing cached data':''}. </p>${data.news.length?data.news.map(n=>`<div class="news-item"><a href="${safeURL(n.url)}" target="_blank" rel="noopener noreferrer">${escape(n.title)}</a><small>${escape(n.publisher)} · ${formatTime(n.date)}</small></div>`).join(''):'<p>No related news found. </p>'}`;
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
  paint();canvas.onpointermove=event=>{const rect=canvas.getBoundingClientRect(),index=Math.max(0,Math.min(bars.length-1,Math.round(((event.clientX-rect.left)-left)/(width-left-right)*(bars.length-1))));paint(index);const b=bars[index];$('#chart-readout').textContent=`${dateKey(new Date(b.time*1000),'UTC')}　Open ${number(b.open)}　High ${number(b.high)}　Low ${number(b.low)}　Close ${number(b.close)}　Volume ${number(b.volume,0)}`};canvas.onpointerleave=()=>paint();
}
async function loadBitcoin(){
  try{const data=await api('bitcoin');const cards=[
    ['Bitcoin price',data.price?.USD,'USD','USD, check the timestamp. ',data.price?.time?new Date(data.price.time*1000).toISOString():null],
    ['Hash rate',data.hashrate?.currentHashrate?data.hashrate.currentHashrate/1e18:null,'EH/s','Estimated network computing power, a measure of mining resources. '],
    ['Mining difficulty',data.hashrate?.currentDifficulty?data.hashrate.currentDifficulty/1e12:null,'T','Difficulty adjusts to the pace of block production. '],
    ['Next adjustment',data.difficulty?.difficultyChange,'%','Estimated from current block times, subject to change. '],
    ['Priority fee rate',data.fees?.fastestFee,'sat/vB','Based on demand for block space, independent of transaction value. '],
    ['Fear \u0026 Greed',data.sentiment?Number(data.sentiment.value):null,'/100','Sentiment provides context, compare price and on-chain data. ',data.sentiment?new Date(+data.sentiment.timestamp*1000).toISOString():null]
  ];$('#bitcoin-grid').innerHTML=cards.map(([title,value,unit,description,time])=>`<article class="btc-card"><h3>${title}</h3><strong>${number(value)}</strong><span class="unit">${value===null||value===undefined?'':unit}</span><p>${description}</p>${time?`<small>As of ${formatTime(time)}</small>`:''}</article>`).join('');$('#bitcoin-status').textContent=`Retrieved ${formatTime(data.fetchedAt)} · mempool.space / Alternative.me${data.stale?' · showing cached data':''}${data.failed.length?' · Some sources unavailable':''}`}catch(error){$('#bitcoin-status').textContent=error.message;$('#bitcoin-grid').innerHTML='<p class="error-state">Bitcoin data unavailable, try again later. </p>'}
}
const tabButtons=[...document.querySelectorAll('[data-tab]')];
function selectTab(button){state.tab=button.dataset.tab;const u=new URL(location.href);u.searchParams.set('tab',state.tab);u.hash='';history.replaceState(null,'',u);tabButtons.forEach(b=>{const selected=b===button;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;$(`#panel-${b.dataset.tab}`).hidden=!selected});if(state.tab==='signals'&&!state.screen)loadSignals();if(state.tab==='bitcoin'&&!$('#bitcoin-grid').children.length)loadBitcoin()}
tabButtons.forEach((button,index)=>{button.addEventListener('click',()=>selectTab(button));button.addEventListener('keydown',event=>{let target=index;if(event.key==='ArrowRight')target=(index+1)%tabButtons.length;else if(event.key==='ArrowLeft')target=(index-1+tabButtons.length)%tabButtons.length;else if(event.key==='Home')target=0;else if(event.key==='End')target=tabButtons.length-1;else return;event.preventDefault();selectTab(tabButtons[target]);tabButtons[target].focus()})});
renderCalendar();loadMarkets();loadEconomic();loadCalendarPeriod();

mountDesk()
const active=tabButtons.find(b=>b.dataset.tab===new URLSearchParams(location.search).get('tab'))
if(active){
  const anchor=location.hash.slice(1)
  selectTab(active)
  const node=document.getElementById(anchor)||active
  const details=node.closest('details');if(details)details.open=true
  if(anchor)requestAnimationFrame(()=>node.scrollIntoView({block:'start'}))
}
