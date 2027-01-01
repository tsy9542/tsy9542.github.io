// Cached readers using the old module expect the whole dictionary.
const get=async name=>{
  const result=await fetch(new URL('./search-'+name+'.json',import.meta.url),{cache:'no-cache'})
  if(!result.ok)throw Error('Search unavailable')
  return result.json()
}
const data=await get('data')
const revision=data['/#search-parts']
if(revision){
  delete data['/#search-parts']
  for(const part of await Promise.all(['ascii','unicode'].map(get))){
    if(part['/#search-parts']!==revision)throw Error('Search version changed')
    for(const [path,text] of Object.entries(part))if(Object.hasOwn(data,path))data[path]+=' '+text
  }
}
export default data
