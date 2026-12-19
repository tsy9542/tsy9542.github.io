import {decorate,distance,edge,freshness,km,matches,norm,rank,reviews,safeLink,topics} from './engine.mjs'
import {localTime,scheduled,weekly} from './hours.mjs'
import {foodLayer} from './layer.mjs'

const $=sel=>document.querySelector(sel)
const app=$('#app'),panel=$('#panel'),body=$('#body')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const enc=encodeURIComponent
const icon=name=>`<svg aria-hidden="true" class="icon"><use href="assets/icons.svg#${name}"/></svg>`
const btn=(op,text,arg='',cls='')=>`<button type="button" class="${cls}" data-do="${op}" data-v="${esc(arg)}">${text}</button>`
const out=(url,text,cls='')=>safeLink(url)?`<a href="${esc(safeLink(url))}" class="${cls}" rel="noopener noreferrer" target="_blank">${text}${icon('arrow-up-right')}</a>`:''
const tagList=p=>p.tags.slice(0,4).map(t=>`<span>${esc(t)}</span>`).join('')
const storageKey='aji-graph:bookmarks:v1'
const isLive=p=>p.id.startsWith('live-')
const photo=p=>photos[p.id]? `<img loading="lazy" src="assets/${esc(photos[p.id].file)}" alt="${esc(p.name)} 實景，攝影 ${esc(photos[p.id].author)}">`:''
const symbol={正餐:'utensils',咖啡:'coffee',甜點:'cake-slice',麵包:'croissant',小吃:'sandwich',飲品:'glass-water',酒吧:'wine'}
const cityLabel=p=>[region(p.country),p.city].filter(Boolean).filter((v,i,a)=>i===a.indexOf(v)).join(' ・ ')
const fetchData=async key=>{
  const r=await fetch('data/'+key+'.json',{credentials:'omit'})
  if(!r.ok)throw Error(key)
  return r.json()
}
let countries,land,centers,photos,guide,all=[],areas=[],cities=[],shards,byId=new Map(),book=new Set()
let fullCatalog,cityPromise,page='home',destroyMap,changeMap,live=[],lastA,toastTimer,filter='',query='',scope='',showCount=24
let graphPrefs={mode:'mix',tag:'',country:''},currentA,currentB,searchMode='place',searchCC='',photoStart=0
const ccNames=new Intl.DisplayNames(['zh-Hant-TW'],{type:'region'})
const region=c=>c==='TW'?'台灣':c&&/^[A-Z]{2}$/.test(c)?ccNames.of(c):''
const localKey=(c,s)=>norm([c,region(c),countries[c]?.[0],s].join(' '))
const venue=(p)=>decorate(p,localKey(p.country,p.city)+(areas.find(a=>a.name===p.city)?.key||''))
const get=id=>byId.get(id)||live.find(p=>p.id===id)||[currentA,currentB].find(p=>p?.id===id)
const timeByCity=new Map()
const clock=p=>localTime(timeByCity.get(p.city))
const ready=p=>!['資料已逾 30 天','待查證'].includes(freshness(p))
function toast(text){
  clearTimeout(toastTimer)
  ;(panel.open?panel:document.body).append($('#toast'))
  $('#toast').textContent=text
  toastTimer=setTimeout(()=>$('#toast').textContent='',3500)
}
function popup(html,cls=''){
  panel.className=cls
  body.innerHTML=html
  if(!panel.open) panel.showModal()
  panel.scrollTop=0
}
function addRows(rows){
  for(const v of rows){
    if(byId.has(v.id)||!v.name||!Array.isArray(v.tags)||!Number.isFinite(v.lat)||!Number.isFinite(v.lon))continue
    const p=venue(v)
    byId.set(v.id,p)
    all.push(p)
  }
}
async function loadCatalog(){
  if(!fullCatalog)fullCatalog=(async()=>{
    const jobs=shards.slice()
    const pick=async()=>{while(jobs.length){const k=jobs.shift();addRows(await fetchData(k))}}
    await Promise.all([pick(),pick(),pick()])
  })().catch(()=>{fullCatalog=null;toast('部分地區暫時無法載入，稍後可再試一次。')})
  return fullCatalog
}
function loadCities(){
  if(!cityPromise)cityPromise=Promise.all([0,1,2,3,4].map(i=>fetchData('cities'+i))).then(arrays=>{
    cities=arrays.flat().map(([cc,name,lat,lon,aliases])=>({cc,name,lat,lon,key:norm(name+aliases)}))
  }).catch(()=>{cityPromise=null;toast('地名索引載入失敗，仍可使用選店與地圖。')})
  return cityPromise
}
async function init(){
  ;[countries,land,centers,photos,guide,shards]=await Promise.all(['countries','land','centers','photos','guide','shards'].map(fetchData))
  for(const [cc,name,lat,lon,zone,alias] of centers) {
    areas.push({cc,name,lat,lon,key:localKey(cc,name+alias)})
    timeByCity.set(name,zone)
  }
  addRows(guide)
  try {
    const ids=JSON.parse(localStorage.getItem(storageKey)||'[]')
    if(Array.isArray(ids))book=new Set(ids.filter(x=>typeof x==='string'&&x.length<100).slice(0,2000))
  }catch{}
  count()
  await render()
  window.addEventListener('hashchange',render)
  loadCatalog()
}
function count(){$('#n').textContent=book.size?book.size:''}
function saveButton(p){
  return `<button class="bookmark ${book.has(p.id)?'marked':''}" aria-label="${book.has(p.id)?'移除收藏':'收藏'} ${esc(p.name)}" aria-pressed="${book.has(p.id)}" data-do="save" data-v="${esc(p.id)}">${icon('bookmark')}</button>`
}
function save(p){
  if(isLive(p))return
  if(book.has(p.id))book.delete(p.id)
  else if(book.size<2000)book.add(p.id)
  else return toast('收藏已達 2,000 家上限。')
  count()
  document.querySelectorAll('[data-do="save"]').forEach(b=>{if(b.dataset.v===p.id)b.outerHTML=saveButton(p)})
  if(page==='saved')listUpdate()
  try{localStorage.setItem(storageKey,JSON.stringify([...book]));toast(book.has(p.id)?'已加入這台裝置的收藏':'已移除收藏')}
  catch{toast('瀏覽器未允許儲存，收藏只保留到離開本頁。')}
}
function heading(en,zh){return `<div class="heading"><h2>${zh}</h2><span class="latin">${en}</span></div>`}
const pins=[
  ['紐約',281,124,-23,-37],['墨西哥城',205,182,-66,10],['巴黎',445,102,1,-36],
  ['東京',747,138,36,-20],['台北',720,166,33,19],['新加坡',689,230,-48,28],
  ['雪梨',776,324,19,29],['開普敦',480,324,16,29],['布宜諾斯艾利斯',309,326,-66,27]
]
function atlas(){
  const routes=[[0,2],[0,1],[2,3],[3,4],[4,5],[5,6],[8,7],[5,7]]
  const lines=routes.map(([i,j])=>{
    const [,x,y]=pins[i],[,xx,yy]=pins[j]
    return `M${x} ${y} Q${(x+xx)/2} ${Math.min(y,yy)-Math.abs(xx-x)*.35} ${xx} ${yy}`
  }).join('')
  const grid=Array.from({length:13},(_,i)=>`M${450+(i-6)*42} 2Q${450+(i-6)*102} 200 ${450+(i-6)*55} 398`).join('')+
    Array.from({length:8},(_,i)=>'M10 '+(i*49+24)+'H890').join('')
  return `<div class="atlas">
    <svg viewBox="0 0 900 412" role="img" aria-label="點選國家或地區查看當地美食。跨國虛線為示意連線。">
      <path d="${grid}" stroke="#d9d8c9" opacity=".55" stroke-width=".8" fill="none"/>
      <g class="land">${land.map(([cc,d])=>`<path data-do="cc" data-v="${cc}" d="${d}"><title>${esc(region(cc))}</title></path>`).join('')}</g>
      <path class="arcs" d="${lines}" fill="none" stroke="#c85034" stroke-width="1.6" stroke-dasharray="5 6"/>
    </svg>
    ${pins.map(([n,x,y,dx,dy])=>`<button class="pin" aria-label="${n}" data-do="city" data-v="${n}" style="left:${x/9}%;top:${y/4.12}%;--dx:${dx/9}cqw;--dy:${dy/9}cqw"><span>${n}</span></button>`).join('')}
    <div class="mapnote">${btn('cc',icon('globe')+' 選擇國家或地區 '+icon('chevron-down'))}</div>
  </div>`
}
function home(){
  app.innerHTML=`<section class="hero">
    <div class="intro">
      <div class="overline"><span></span>WORLD FOOD ATLAS</div>
      <h1>從喜歡的味道，<br>找到<span>下一家。</span></h1>
      <p>選一座城市，沿著口味探索各地餐桌。</p>
      <button class="searchbar" data-do="openSearch">${icon('search')}搜尋城市、店名或料理<span>${icon('arrow-right')}</span></button>
      <div class="popular"><small>熱門</small>${['台北','東京','福岡','巴黎'].map(s=>btn('city',s,s)).join('')}</div>
    </div>
    ${atlas()}
  </section>
  <section class="flavors">${Object.keys(topics).map(t=>btn('topic',icon(symbol[t])+t,t)).join('')}${btn('surprise',icon('shuffle')+'隨機探索')}</section>
  <section class="feature"><div class="line">${heading('FIELD NOTES','城市選店')}<div class="row">${btn('roll',icon('rotate-ccw')+' 換一批')}${btn('all','全部店家 '+icon('arrow-right'))}</div></div><div id="featured"></div></section>
  <section class="invite"><div>${heading('TASTE GRAPH','風味關係')}<p>喜歡咖啡，也喜歡老店的氣氛？選兩家店，找出兩者的交集。</p></div><a class="primary" href="#graph/fr-flore/jp-ginza-kimuraya">試試巴黎與東京的咖啡館${icon('arrow-right')}</a></section>`
  featured()
}
function featured(){
  const list=Object.keys(photos).map(get).filter(Boolean)
  const src=list.length>=4?list:guide.map(x=>get(x.id))
  const items=Array.from({length:4},(_,i)=>src[(photoStart+i)%src.length])
  $('#featured').innerHTML=items.map((p,i)=>`<article class="story">
    <button data-do="detail" data-v="${esc(p.id)}" class="storylink">
    <div class="picture">${photo(p)||icon(symbol[p.category[0]]||'store')}</div>
    <div class="storybody"><small>${icon('map-pin')} ${esc(cityLabel(p))}</small><h3>${esc(p.name)}</h3><p>${esc(p.note)}</p></div></button>
    ${saveButton(p)}<div class="storyfoot">${btn('graph',icon('waypoints')+' 相似店家',p.id)}${photos[p.id]?btn('credits','攝影來源',p.id):''}</div></article>`).join('')
}
function item(p,op='detail',end='',saveable=true){
  const sub=p.tags.filter(t=>t!==p.type).slice(0,2).join(' · ')
  return `<div class="item"><button class="choose" data-do="${op}" data-v="${esc(p.id)}">
    <span class="type">${icon(symbol[p.category[0]]||'store')}</span>
    <span><b>${esc(p.name)}</b><small>${esc([p.city||region(p.country),p.type,sub].filter(Boolean).join(' · '))}</small></span>
    ${end?'<em>'+esc(end)+'</em>':''}</button>${saveable&&!isLive(p)?saveButton(p):''}</div>`
}
function areaRows(list){
  return list.map(c=>btn('area',icon('map-pin')+`<b>${esc(c.name)}</b><small>${esc(region(c.cc))}</small>`+icon('arrow-right'),JSON.stringify([c.cc,c.name,c.lat,c.lon]),'area')).join('')
}
function searchBox(mode='place',cc='',start=''){
  searchMode=mode;searchCC=cc
  const title=mode==='second'?'加入第二家店':mode==='first'?'選擇起點':cc?region(cc):mode==='world'?'選擇國家或地區':'探索城市與店家'
  popup(`${heading('SEARCH',esc(title))}
    <div class="field">${icon('search')}<input type="search" id="find" placeholder="${['second','first'].includes(mode)?'輸入店名、地區或標籤':'輸入國家、城市、店名或料理'}" value="${esc(start)}" maxlength="90" autocomplete="off"></div>
    <div id="hits"></div>`,'search-panel')
  $('#find').focus()
  updateHits()
  Promise.all([loadCatalog(),loadCities()]).then(()=>{if($('#hits'))updateHits()})
}
function updateHits(){
  const q=$('#find').value.trim(),key=norm(q),cc=searchCC,mode=searchMode
  const ccs=Object.keys(countries).filter(k=>!cc&&localKey(k,'').includes(key)).sort((a,b)=>region(a).localeCompare(region(b),'zh-Hant'))
  const options=areas.filter(a=>(!cc||cc===a.cc)&&a.key.includes(key))
  const shown=options.slice(0,q?4:cc?14:6)
  const moreCities=cc||q?cities.filter(c=>(!cc||c.cc===cc)&&c.key.includes(key)&&!shown.some(z=>z.cc===c.cc&&Math.abs(c.lat-z.lat)<.09&&Math.abs(c.lon-z.lon)<.09)):[]
  const related=moreCities.slice(0,cc?18:4)
  const choose=['second','first'].includes(mode)
  const matchesHere=all.filter(p=>(!cc||cc===p.country)&&matches(p,q)&&!(mode==='second'&&p.id===currentA?.id))
  if(choose&&!q)matchesHere.sort((a,b)=>Number(book.has(b.id))-Number(book.has(a.id)))
  const switches=cc?btn('cc',icon('arrow-left')+' 所有國家或地區','','under'):''
  const regions=cc||!q&&mode!=='world'?'':`<div class="chips">${ccs.slice(0,q?7:250).map(k=>btn('cc',esc(region(k)),k)).join('')}</div>`
  const dest=shown.concat(related)
  const rows=dest.length?`<h4>${q||cc?'前往街區地圖':'常用城市'}</h4><div class="cityrows">${areaRows(dest)}</div>${moreCities.length>related.length?'<small>還有其他地名，輸入城市名稱可縮小範圍。</small>':''}`:''
  let results=matchesHere.slice(0,choose?40:8)
  const op=mode==='second'?'other':mode==='first'?'graph':'detail'
  const exact=matchesHere.filter(p=>norm(p.name)===key)
  if(exact.length)results=[...new Set([...exact.slice(0,3),...results])]
  $('#hits').innerHTML=(choose?'':switches+regions+rows)+(mode==='world'&&!q?'':results.length?
    `<h4>${q||cc?'店家':'選店'} · ${matchesHere.length}</h4>${results.map(p=>item(p,op,'',false)).join('')}`+
    (!choose?btn('results','查看全部結果 '+icon('arrow-right'),'','under'):''):
    '<p class="muted">這個條件沒有符合的編目店家。可改用城市名稱或地圖查找。</p>'+
    (choose?'':out('https://www.google.com/maps/search/?api=1&query='+enc([region(cc),q||'餐廳'].join(' ')),'在 Google 地圖查詢','under')))
}
function chips(chosen,action){
  return `<div class="chips">${['',...Object.keys(topics)].map(t=>btn(action,t||'全部',t,t===chosen?'on':'')).join('')}</div>`
}
function listPage(saved=false){
  app.innerHTML=`<section class="sub">
    <div class="line">${heading(saved?'MY PLACES':'DIRECTORY',saved?'我的收藏':'全球店家索引')}${btn('cc',icon('globe')+' 換地區','','under')}</div>
    <p class="muted">${saved?'收藏只儲存在這台裝置的瀏覽器。':'搜尋已編目的店家。其他地區請用街區地圖。'}</p>
    <div class="filters"><div class="field">${icon('search')}<input id="keyword" type="search" maxlength="90" value="${esc(query)}" placeholder="城市、菜色或店名"></div>
    <select id="scope" aria-label="國家或地區">${selectCountry(scope)}</select>
    <label><input id="guide" type="checkbox"> 有店家來源</label>
    <label><input id="hours" type="checkbox"> 符合一般時段</label></div>
    <div id="categories">${chips(filter,'filter')}</div>
    <div id="list"></div></section>`
  listUpdate()
}
function selectCountry(cc){
  return '<option value="">所有地區</option>'+[...new Set(all.map(p=>p.country))].sort().map(k=>`<option value="${k}" ${k===cc?'selected':''}>${esc(region(k))}</option>`).join('')
}
function listUpdate(){
  const dt=new Map(centers.map(([c,name,x,y,z])=>[name,localTime(z)]))
  const active=$('#hours').checked
  const results=all.filter(p=>(page!=='saved'||book.has(p.id))&&(!scope||scope===p.country)&&
    (!$('#guide').checked||p.note)&&(!active||ready(p)&&scheduled(p.hours,dt.get(p.city))===true)&&matches(p,query,filter))
  $('#list').innerHTML=`<p class="muted">共 ${results.length.toLocaleString()} 家　${active?'當地時間符合每週時段，未計假日和臨時異動。':'營業狀態請向店家確認。'}</p>`+
    (results.length?`<div class="listgrid">${results.slice(0,showCount).map(p=>item(p,'detail',p.note?'選店':'')).join('')}</div>`+
      (results.length>showCount?btn('more','再看更多','','outline more'):''):
    `<div class="empty">${page==='saved'&&!book.size?'點店名旁的書籤，把想去的店留在這裡。':'沒有符合的店家，試試其他條件或街區地圖。'}<br>${btn('all','瀏覽全部店家','','under')}</div>`)
}

function mapPage(cc,name,lat,lon){
  if(!Number.isFinite(lat)||!Number.isFinite(lon)||lat>85||lat< -85||Math.abs(lon)>180||!Object.hasOwn(countries,cc)) return go('map')
  app.innerHTML=`<section class="sub mapview"><div class="line">
    <div class="heading"><h2>${esc(name)}</h2><span>${esc(region(cc))}</span></div>
    <div class="row">${btn('openSearch',icon('search')+' 換城市','','outline')}${btn('locate',icon('locate-fixed')+' 我附近','','outline')}</div>
    </div><div class="maplayout">
    <div id="map" aria-label="街區地圖"></div>
    <aside>
      <div class="field">${icon('search')}<input id="mapword" type="search" placeholder="搜尋這一區的店名與分類" maxlength="70"></div>
      <div id="mchips">${chips('','mfilter')}</div>
      <div id="mstatus" role="status"></div>
      <div id="near"></div>
    </aside></div>
    <div class="legend"><b>●</b> 編目店家　<strong>●</strong> 線上地圖店家　距離從地圖中心計算。地圖標記未確認營業狀態。</div>
    <p class="muted">© ${out('https://www.openstreetmap.org/copyright','OpenStreetMap contributors')} · ${out('https://opendatacommons.org/licenses/odbl/1-0/','ODbL')} · ${out('https://www.openstreetmap.org/fixthemap','回報地圖問題')}</p></section>`
  const L=window.L
  const map=L.map('map',{scrollWheelZoom:false,preferCanvas:true,minZoom:3,maxZoom:19,worldCopyJump:true}).setView([lat,lon],16)
  const base=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(map)
  map.attributionControl.addAttribution('<a href="https://openfreemap.org/">OpenFreeMap</a> © <a href="https://openmaptiles.org/">OpenMapTiles</a>')
  let tileWarnings=0
  base.on('tileerror',()=>{if(++tileWarnings===2)toast('底圖連線異常，仍可從清單查看店家。')})
  let category='',status='loading',limit=35
  const dots=L.layerGroup().addTo(map)
  const overlay=foodLayer(map,{
    onChange(rows,s){
      status=s
      const center=map.getCenter()
      const local=km({lat,lon},{lat:center.lat,lon:center.lng})<18
      live=rows.filter(p=>!byId.has(p.source.replace('https://www.openstreetmap.org/',''))&&
        !guide.some(v=>norm(v.name)===norm(p.name)&&km(p,v)<.1))
        .map(p=>venue({...p,country:local?cc:'',city:local?name:''}))
      update()
    },
    onPick:p=>detail(get(p.id))
  })
  function update(){
    const word=$('#mapword').value,bounds=map.getBounds(),center={lat:map.getCenter().lat,lon:map.getCenter().lng}
    const fits=p=>matches(p,word,category)
    const local=all.filter(p=>bounds.contains([p.lat,p.lon])&&fits(p))
    const online=live.filter(fits)
    const ids=new Set(online.map(p=>p.id))
    overlay.filter(p=>ids.has(p.id))
    dots.clearLayers()
    const rows=local.concat(online).map(p=>({p,d:km(p,center)})).sort((a,b)=>a.d-b.d)
    for(const {p} of rows.filter(o=>!isLive(o.p)).slice(0,300)){
      const label=document.createElement('span')
      label.textContent=p.name
      L.circleMarker([p.lat,p.lon],{radius:p.note?9:7,weight:2,color:'#fffaf1',fillColor:'#c34423',fillOpacity:1,bubblingMouseEvents:false})
        .addTo(dots).bindTooltip(label).on('click',()=>detail(p))
    }
    const msg={loading:'讀取線上圖層中…',partial:'部分點位，請放大地圖查看更多',ready:'',error:'線上圖層暫時無法讀取',zoom:'放大到街區即可讀取更多店家'}[status]
    $('#mstatus').textContent=rows.length+' 家　'+msg
    $('#near').innerHTML=rows.slice(0,limit).map(({p,d})=>item(p,'detail',distance(d),false)).join('')+
      (rows.length>limit?btn('mMore','顯示更多','','under'):'')+
      (!rows.length&&status!=='loading'?`<div class="empty">這個範圍找不到符合的店。<br>${btn('mZoom','放大至街道','','under')} ${out('https://www.google.com/maps/search/?api=1&query='+enc((word||category||'餐廳')+' '+center.lat.toFixed(5)+','+center.lon.toFixed(5)),'到 Google 地圖查詢','under')}</div>`:'')
  }
  map.on('moveend',()=>{
    const c=map.getCenter()
    if(km({lat,lon},{lat:c.lat,lon:c.lng})>18){
      $('.mapview h2').textContent='目前區域'
      $('.mapview .heading span').textContent=''
    }else{
      $('.mapview h2').textContent=name
      $('.mapview .heading span').textContent=region(cc)
    }
    live=[];limit=35;status='loading';update();$('#near').scrollTop=0})
  changeMap=(op,v)=>{
    if(op==='mfilter'){category=v;$('#mchips').innerHTML=chips(v,'mfilter')}
    if(op==='mMore')limit+=45
    else if(op==='mZoom')map.setZoom(Math.min(19,Math.max(16,map.getZoom()+1)))
    else if(op==='locate'){
      if(!navigator.geolocation)return toast('瀏覽器未支援定位。')
      navigator.geolocation.getCurrentPosition(({coords})=>{
        if(page!=='map'||!map.getContainer().isConnected)return
        map.setView([coords.latitude,coords.longitude],16)
        $('.mapview h2').textContent='我附近'
        $('.mapview .heading span').textContent=''
      },()=>toast('未能取得位置。可用城市搜尋或移動地圖。'),{timeout:10000,maximumAge:60000})
    }
    update()
  }
  $('#mapword').oninput=()=>changeMap('word')
  destroyMap=()=>{overlay.destroy();map.remove();changeMap=null;destroyMap=null}
  update()
}
function detail(p){
  if(!p)return toast('這家店已離開地圖範圍，請重新選擇。')
  const t=clock(p),slot=ready(p)?scheduled(p.hours,t):null
  const phone=p.phone?.replace(/[\s()\-.]/g,'')
  const link=p.web||p.source
  const timeLabel=slot===null?'無法判斷現在是否營業':slot?'符合一般營業時段':'目前在一般時段以外'
  const ref=p.note?'資料核對':isLive(p)?'線上圖層':'地圖快照'
  const hasPhoto=!!photos[p.id]
  popup(`<div class="sheet">
    ${hasPhoto?`<div class="banner">${photo(p)}${btn('credits','歷史實景 · 攝影與授權',p.id)}</div>`:''}
    <div class="crumb">${icon('map-pin')}${esc(cityLabel(p)||'地圖上的店家')}</div>
    <div class="line"><h2>${esc(p.name)}</h2>${isLive(p)?'':saveButton(p)}</div>
    <div class="tags">${tagList(p)}</div>
    ${p.note?'<p>'+esc(p.note)+'</p>':''}
    <div class="actions">${btn('graph',icon('waypoints')+' 從這家探索',p.id,'primary')}
    ${isLive(p)?'':btn('point',icon('map')+' 看位置',p.id,'outline')}${!isLive(p)?btn('share',icon('share-2')+' 分享',p.id,'outline'):''}</div>
    <section class="check"><b>${icon('clock-3')}${timeLabel}</b>
    <small>${esc(t?'當地'+t.text+'  ·  ':'')}${esc(freshness(p))}。出發前請查公告或電話確認。</small>
    <p>${esc(weekly(p.hours))}</p></section>
    <dl><dt>地址</dt><dd>${esc(p.address||'僅有地圖參考位置')}<small>${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}　${btn('copy','複製',p.address||p.lat+','+p.lon,'under')}</small></dd>
    ${phone&&/^\+?[0-9]{7,15}$/.test(phone)?`<dt>電話</dt><dd><a href="tel:${phone}">${esc(p.phone)}</a></dd>`:''}
    <dt>交通</dt><dd>${out('https://www.google.com/maps/dir/?api=1&destination='+enc(p.lat+','+p.lon),'規劃到此處的路線')}<small>位置僅供參考，請核對分店地址。</small></dd>
    ${p.note?'<dt>店家</dt><dd>'+out(link,'查看店家資訊')+'</dd>':''}</dl>
    <h3>查看近期評價</h3><div class="actions">${reviews(p).map(([n,url])=>out(url,n,'outline')).join('')}</div>
    <p class="muted">開啟外部平台或限定網站搜尋。請核對同名店家與分店地址。</p>
    <hr><small>${ref} ${esc(p.checked||'· 無店家核對日期')} ${p.edited?'／ 節點更新 '+esc(p.edited):''}<br>
    ${out(p.source,'原始資料')}　${p.geoSource?out(p.geoSource,'位置來源'):''}　${btn('help','判讀方式','','under')}</small>
    ${isLive(p)?'<p class="muted">這是地圖的即時顯示點，只在目前探索中使用。可開啟原始資料或在外部地圖儲存。</p>':''}
    </div>`,'drawer')
}
function graph(a,b){
  if(!a)return go('graph/tw-yongkang-beef')
  if(a===b)b=null
  currentA=a;currentB=b
  if(!isLive(a))lastA=a.id
  const pref=graphPrefs
  if(!isLive(a)&&(!b||!isLive(b))){
    const parts=['graph',a.id,b?.id||'',pref.mode==='mix'?'':pref.mode,pref.tag,pref.country]
    while(!parts.at(-1))parts.pop()
    history.replaceState(null,'','#'+parts.map(enc).join('/'))
  }
  const tags=[...new Set([...a.tags,...(b?.tags||[])])]
  const rows=rank(isLive(a)||b&&isLive(b)?all.concat(live):all,a,{...pref,b})
  const positions=b?[[16,15],[84,15],[16,50],[84,50],[16,85],[84,85]]:[[17,23],[83,23],[50,15],[17,77],[83,77],[50,85]]
  const centers=b?[[50,36],[50,64]]:[[50,50]]
  function node(p,[x,y],root,score){
    const text=p.name.length>14?p.name.slice(0,13)+'…':p.name
    return `<button data-do="detail" data-v="${esc(p.id)}" class="node ${root?'root':''}" style="left:${x}%;top:${y}%" title="${esc(p.name)}"><small>${esc(p.city||p.type)} ${score? ' · '+score+' 分':''}</small><b>${esc(text)}</b></button>`
  }
  const wires=rows.map(({left,right},i)=>centers.map(([x,y],j)=>{
    const v=j?right:left
    return `<line x1="${x}%" y1="${y}%" x2="${positions[i][0]}%" y2="${positions[i][1]}%" stroke="${j?'#43776d':'#c04b30'}" stroke-opacity="${.32+v.score*.006}" stroke-width="${.7+v.score*.038}"/>`
  }).join('')).join('')
  const why=(e,who)=>`<small>${who}${esc(e.shared.join('、')||'無共同標籤')} · ${distance(e.d)} · ${e.score} 分</small>`
  app.innerHTML=`<section class="sub">
    <div class="line">${heading('TASTE GRAPH','風味關係')}${btn('help',icon('info')+' 連線怎麼算','','under')}</div>
    <div class="anchors">${btn('first',icon('search')+esc(a.name),a.id,'outline')}<span>＋</span>
    ${btn('second',b?esc(b.name):'加入第二家店','','outline')}${b?btn('clearB',icon('x')+' 移除第二家','','under'):''}
    ${!isLive(a)&&!b?.id.startsWith('live-')?btn('shareGraph',icon('share-2')+' 分享','','under'):''}</div>
    <div class="graphlayout"><div>
    <div class="chips modes">${[['mix','綜合'],['taste','相似口味'],['walk',b?'第一家 3 公里內':'起點 3 公里內']].map(([m,s])=>btn('mode',s,m,m===pref.mode?'on':'')).join('')}
    <select id="graphcc" aria-label="限定推薦地區">${selectCountry(pref.country)}</select></div>
    <div class="network"><svg width="100%" height="100%" aria-hidden="true">${wires}</svg>
    ${node(a,centers[0],true)}${b?node(b,centers[1],true):''}
    ${rows.map((r,i)=>node(r.p,positions[i],false,r.score)).join('')}</div>
    <p class="muted">點店名看詳情。線愈粗，兩家店關聯愈強。分數只代表關聯程度。</p>
    </div><aside class="reasons"><h3>想保留哪種特色？</h3>
    <div class="chips">${['',...tags].map(t=>btn('tag',esc(t||'不限'),t,t===pref.tag?'on':'')).join('')}</div>
    ${rows.length?rows.map(({p,left,right,score})=>`<div class="reason"><button data-do="detail" data-v="${esc(p.id)}"><b>${esc(p.name)}</b>
    ${why(left,b?'① ':'')}${right?why(right,'② '):''}</button>${btn('graph','接著探索 '+icon('arrow-right'),p.id,'hop')}</div>`).join(''):
    '<div class="empty">沒有店家同時符合這些條件。<br>'+btn('resetGraph','放寬條件','','under')+'</div>'}
    </aside></div></section>`
}

function help(){
  popup(`<article class="guide">${heading('GUIDE','味旅使用指南')}
  <h3>可以查到哪些店？</h3>
  <p>街區地圖使用 Leaflet、OpenStreetMap 與 OpenFreeMap。點選國家或地區，再選城市。放大至第 15 級後顯示視窗內最多 350 個線上餐飲點。手機可用雙指縮放，電腦可用地圖上的加減鍵。</p>
  <p>目前編目包含 70 座城市的店家樣本與 37 家選店。選店核對日為 2026 年 12 月 19 日，開放地圖快照為 12 月 12 日或 18 日。全球地名搜尋另有 GeoNames 地名索引。不同地區的資料筆數、欄位及精確度會有差異。</p>
  <h3>出發前先確認</h3>
  <p>編目時排除有明確停業、施工或時間矛盾的地圖紀錄。每週時段只採用可判讀的規則，依當地時區計算。超過 30 天、缺少資料或含特殊規則時，不判定時段。連假、售完、最後點餐和臨時休息，請向店家確認。</p>
  <p>請點店家頁的 Google 地圖與在地平台查看近期評論。部分連結是限定平台的搜尋結果，需自行核對分店。本站不保存第三方星等與評論。照片為拍攝當時的歷史實景。</p>
  <h3>風味關係怎麼算？</h3>
  <p>綜合分數採 68% 共同標籤、32% 鄰近程度。標籤相似度使用加權 Dice 係數，常見店型和設施的權重為 0.35，其他為 1。標籤太少時會下修分數。直線距離每增加 1.5 公里，距離分數分母加 1。</p>
  <p>「相似口味」只比較標籤。「起點 3 公里內」把距離權重提高至 76%。選兩家店時用兩邊分數的調和平均，挑出同時相關的候選店。最多顯示六家。這些分數無法代表食物品質或真實步行時間。</p>
  <h3>資料與隱私</h3>
  <p>編目店家的收藏識別碼留在此瀏覽器。即時地圖點只在目前探索中使用。開啟街區地圖會向圖磚服務請求當前區域。只有按「我附近」並同意後才會使用定位，本站不保存定位紀錄。外連會前往各網站，請留意對方的資料政策。</p>
  <p>${out('https://github.com/tsy9542/tsy9542.github.io/tree/main/aji-graph','資料來源、授權與技術文件','under')}　${btn('credits','照片與授權','','under')}</p>
  </article>`)
}
function credits(id){
  popup(`<article class="guide">${heading('CREDITS','攝影與授權')}<p>照片來自 Wikimedia Commons，使用原站提供的縮圖。點作品名可查看拍攝細節與原檔。這些照片呈現拍攝當時的樣貌。</p>
    ${Object.entries(photos).filter(([k])=>!id||k===id).map(([k,f])=>`<p><b>${esc(get(k)?.name)}</b><br>${out(f.url,esc(f.title))}<br>© ${esc(f.author)}　${out(f.licenseUrl,esc(f.license))}</p>`).join('')}
    ${id?btn('detail','回到店家',id,'under'):''}
    <p>地名取自 GeoNames，已篩選與重排。國界使用 Natural Earth 簡化資料。地圖與店家資料依頁尾授權條款提供。字型採源泉圓體月 TW、Noto Serif CJK、Bebas Neue 與裝置字型，圖示來自 Lucide。</p></article>`)
}
function go(hash){
  if(panel.open)panel.close()
  if(location.hash==='#'+hash)render()
  else location.hash=hash
}
function jump(a,b){
  graphPrefs={mode:'mix',tag:'',country:''}
  if(!a)return toast('請重新選擇起點。')
  if(isLive(a)||b&&isLive(b)){currentA=a;currentB=b}
  go('graph/'+enc(a.id)+(b?'/'+enc(b.id):''))
}
async function copy(value){
  try{await navigator.clipboard.writeText(value);toast('已複製')}
  catch{window.prompt('請複製下方內容',value)}
}
let epoch=0
async function render(){
  const step=++epoch
  if(panel.open)panel.close()
  destroyMap?.()
  let parts
  try{parts=location.hash.slice(1).split('/').map(decodeURIComponent)}
  catch{return go('home')}
  const [name,x,y,z,w]=parts
  page=['saved','graph','map','list','place'].includes(name)?name:'home'
  document.querySelectorAll('[data-tab]').forEach(n=>n.setAttribute('aria-current',n.dataset.tab===(['place','list'].includes(page)?'home':page)?'page':'false'))
  if(page!=='home'){
    await loadCatalog()
    if(step!==epoch)return
  }
  window.scrollTo(0,0)
  if(page!=='graph'){live=[];currentA=undefined;currentB=undefined}
  if(page==='graph'){
    const a=get(x||lastA||'tw-yongkang-beef'),b=get(y)
    graphPrefs={mode:['taste','walk'].includes(z)?z:'mix',tag:(w||'').slice(0,48),country:Object.hasOwn(countries,parts[5])?parts[5]:''}
    if(!a||y&&!b){toast('此店家無法從連結重新載入。');return go('graph/tw-yongkang-beef')}
    graph(a,b)
  }else if(page==='map'){
    live=[]
    if(x&&Object.hasOwn(countries,x)&&y&&z&&w)mapPage(x,y.slice(0,90),Number(z),Number(w))
    else mapPage('TW','台北',25.0328,121.5297)
  }else if(page==='list'||page==='saved'){
    filter=Object.hasOwn(topics,y)?y:''
    scope=Object.hasOwn(countries,z)?z:''
    query=(x||'').slice(0,90)
    showCount=24
    listPage(page==='saved')
  }else{
    home()
    if(page==='place'){
      const p=byId.get(x)
      if(p)detail(p);else toast('這家店目前不在目錄內。')
    }
  }
}
const area=(c,n,x,y)=>go(['map',c,enc(n),x,y].join('/'))
function handle(e){
  const target=e.target.closest('[data-do]')
  if(!target)return
  const {do:op,v=''}=target.dataset
  const p=get(v)
  switch(op){
    case 'close':panel.close();break
    case 'credits':credits(v);break
    case 'help':help();break
    case 'openSearch':searchBox();break
    case 'cc':searchBox(v?'area':'world',v);break
    case 'first':searchBox('first');break
    case 'second':searchBox('second');break
    case 'other':jump(currentA,p);break
    case 'clearB':jump(currentA);break
    case 'city':{
      const c=areas.find(a=>a.name===v)
      if(c)area(c.cc,c.name,c.lat,c.lon)
      else searchBox('place','',v)
      break
    }
    case 'point':area(p.country,p.city,p.lat,p.lon);break
    case 'area':area(...JSON.parse(v));break
    case 'mfilter':case 'mZoom':case 'mMore':case 'locate':changeMap?.(op,v);break
    case 'detail':detail(p);break
    case 'save':save(p);break
    case 'share':copy(location.origin+location.pathname+'#place/'+enc(v));break
    case 'shareGraph':copy(location.href);break
    case 'copy':copy(v);break
    case 'graph':jump(p);break
    case 'tag':case 'mode':graphPrefs[op]=v;graph(currentA,currentB);break
    case 'resetGraph':graphPrefs={mode:'mix',tag:'',country:''};graph(currentA,currentB);break
    case 'surprise':detail(all[Math.floor(Math.random()*all.length)]);break
    case 'topic':go('list//'+enc(v));break
    case 'results':go('list/'+enc($('#find').value)+'//'+searchCC);break
    case 'all':go('list');break
    case 'filter':filter=v;showCount=24;$('#categories').innerHTML=chips(v,'filter');listUpdate();break
    case 'more':showCount+=32;listUpdate();break
    case 'roll':photoStart=(photoStart+4)%Math.max(8,Object.keys(photos).length);featured();break
  }
}
document.addEventListener('click',handle)
document.addEventListener('input',e=>{
  if(e.target.id==='find')updateHits()
  if(e.target.id==='keyword'){query=e.target.value;showCount=24;listUpdate()}
})
document.addEventListener('change',e=>{
  if(['scope','hours','guide'].includes(e.target.id)){scope=$('#scope').value;showCount=24;listUpdate()}
  if(e.target.id==='graphcc'){graphPrefs.country=e.target.value;graph(currentA,currentB)}
})
document.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='/'&&!panel.open&&!e.target.closest('input,select,textarea')){e.preventDefault();searchBox()}
  if(e.key==='Enter'&&e.target.id==='find'){
    const choice=$('#hits .area')||$('#hits .choose')||$('#hits .chips button')
    choice?.click()
  }
})
panel.addEventListener('click',e=>{
  const r=panel.getBoundingClientRect()
  if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))panel.close()
})
init().catch(err=>{
  console.error(err)
  app.innerHTML='<div class="empty">資料讀取失敗，請檢查連線。<br><a href="./" class="under">重新載入</a></div>'
})

