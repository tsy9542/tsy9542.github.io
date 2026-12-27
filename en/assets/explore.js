// Compatibility for previously cached article pages and lazy section finders.
import "/en/assets/find.js?v=c39c1fdbf7b6b018"
if(document.querySelector('#finder[open]') || import.meta.url.endsWith('?v=20261221cg'))document.dispatchEvent(new Event('tsy-terms-needed'))
