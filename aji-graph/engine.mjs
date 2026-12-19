// 純函式，不存取 DOM 或網路。位置以 WGS84 經緯度輸入。
export const kinds = {
  restaurant:'餐廳', cafe:'咖啡館', coffee:'咖啡', cheese:'起司', alcohol:'酒類', fast_food:'速食', bar:'酒吧',
  pub:'酒館', ice_cream:'冰品', bakery:'麵包', pastry:'甜點', tea:'茶飲',
  confectionery:'甜點', chocolate:'巧克力', wine:'葡萄酒', beverages:'飲料',
  deli:'熟食', food_court:'美食街', bubble_tea:'手搖飲',juice_bar:'果汁',juice:'果汁', biergarten:'啤酒花園'
}
export const topics = {
  '正餐':/餐廳|美食街|料理|聚餐|晚餐|麵食|拉麵|牛肉麵/,
  '咖啡':/咖啡|café|coffee/i, '甜點':/甜點|冰品|巧克力|和菓子|蛋糕|甜食|冰淇淋/,
  '麵包':/麵包|烘焙|貝果|bakery/i, '小吃':/小吃|點心|速食|熟食|餃|麵食/,
  '飲品':/茶飲|台灣茶|手搖飲|果汁|飲料|咖啡|飲品/, '酒吧':/酒吧|酒館|調酒|啤酒|葡萄酒|居酒屋/
}
export const norm = s => String(s??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('臺','台').replace(/[\s·・'’\-]/g,'')
export function decorate(v, location='') {
  const type=kinds[v.kind] || '餐飲'
  const tags=[...new Set([...(v.tags||[]),type])]
  const category=Object.keys(topics).filter(t=>topics[t].test(tags.join(' ')))
  const key=norm([v.name, location, v.city, v.country, v.address, v.cuisine, v.note, ...tags,...category].join(' '))
  return {...v, tags,type,category,key}
}
export function matches(p,query='',topic='') {
  return (!topic||p.category.includes(topic))&&query.trim().split(/\s+/).every(x=>p.key.includes(norm(x)))
}
export function km(a,b) {
  const rad = Math.PI/180
  const h=Math.sin((a.lat-b.lat)*rad/2)**2 +
    Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2
  return 12742*Math.asin(Math.sqrt(Math.min(1,h)))
}
export const distance = n => n < 1 ? Math.round(1000*n)+' m' : n.toLocaleString('zh-TW',{maximumFractionDigits:n<100?1:0})+' km'

// 常見店型、設施權重較低。採加權 Dice 係數，並讓罕見的共同味道有機會超越只在附近的店。
const broad=new Set([...Object.values(kinds),'可外帶','外帶','可內用','戶外座位','提供外送','可外送','露天座位'])
const weight=t=>broad.has(t) ? .35 : 1
const sum=tags=>tags.reduce((total,t)=>total+weight(t),0)
export function edge(a,b,mode='mix') {
  const shared=a.tags.filter(t=>b.tags.includes(t))
  const d=km(a,b)
  // 只知道店型的兩家餐廳，信心上限低於有實際菜色可比對的組合。
  const taste=2*sum(shared)/Math.max(2.2,sum(a.tags)+sum(b.tags))
  const near=1/(1+d/1.5)
  const w=mode==='walk' ? .24 : mode==='taste' ? 1 : .68
  return {shared,d,taste,near,score:Math.round(100*(w*taste+(1-w)*near))}
}
export function rank(places, a, {b=null,mode='mix',tag='',country='',limit=6}={}) {
  const out=[]
  for(const p of places) {
    if(p.id===a.id || p.id===b?.id || country&&p.country!==country || tag&&!p.tags.includes(tag)) continue
    const left=edge(a,p,mode), right=b?edge(b,p,mode):null
    if (mode==='walk'&&left.d>3) continue
    if (!left.score || right&&!right.score) continue
    // 雙起點用調和平均，避免單邊高分遮蔽另一邊。
    const score=right?Math.round(2*left.score*right.score/(left.score+right.score)):left.score
    out.push({p,left,right,score})
  }
  return out.sort((x,y)=>y.score-x.score || x.left.d-y.left.d || x.p.id.localeCompare(y.p.id)).slice(0,limit)
}

export function safeLink(raw, host='') {
  try {
    const u=new URL(raw)
    if(!/^https:\/\//i.test(raw)||u.protocol!=='https:'||u.username||u.password||u.port||
       !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(u.hostname)||/\.(local|localhost|internal)$/i.test(u.hostname)||
       host&&u.hostname!==host) return ''
    return u.href
  } catch { return '' }
}
export function freshness(p,now=Date.now()){
  const day=Date.parse(p.checked),age=Math.floor((now-day)/86400000)
  if(!Number.isFinite(day)||new Date(day).toISOString().slice(0,10)!==p.checked||age<0) return '待查證'
  if(age>30) return '資料已逾 30 天'
  return p.note?'有店家資料來源':'地圖資料'
}
export function reviews(p) {
  const enc=encodeURIComponent
  const target=enc([p.name,p.address || p.city || [p.lat,p.lon].join(',')].filter(Boolean).join(' '))
  const maps='https://www.google.com/maps/search/?api=1&query='+target
  const local=(label,domain)=>[label+' 搜尋','https://www.google.com/search?q='+enc('site:'+domain+' ')+target]
  const byRegion={
    JP:safeLink(p.tabelog,'tabelog.com')?['食べログ 店家頁',safeLink(p.tabelog,'tabelog.com')]:local('食べログ','tabelog.com'),
    TW:local('愛食記','ifoodie.tw'), HK:local('OpenRice','openrice.com'), MO:local('OpenRice','openrice.com'),
    KR:['Naver 地圖','https://map.naver.com/p/search/'+enc(p.name)],
    TH:local('Wongnai','wongnai.com'), CN:local('大眾點評','dianping.com'),
    SG:local('Burpple','burpple.com'), MY:local('Burpple','burpple.com'),
    IN:local('Zomato','zomato.com'), BR:local('Restaurant Guru','restaurantguru.com'),
    AU:local('AGFG','agfg.com.au'), DE:local('OpenTable','opentable.de')
  }
  if(['US','CA','GB','IE'].includes(p.country))byRegion[p.country]=['Yelp 搜尋','https://www.yelp.com/search?find_desc='+enc(p.name)+'&find_loc='+enc(p.address || p.city || p.country)]
  if(['FR','ES','IT','PT','NL','BE','CH','SE'].includes(p.country))byRegion[p.country]=local('TheFork','thefork.com')
  return [['Google 地圖評價',maps],Object.hasOwn(byRegion,p.country)?byRegion[p.country]:local('Tripadvisor','tripadvisor.com')]
}
