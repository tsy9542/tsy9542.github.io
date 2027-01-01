// Compatibility for cached readers that import the previous module URL.
const result = await fetch(new URL('./search-data.json',import.meta.url))
if (!result.ok) throw Error('Search unavailable')
export default await result.json()
