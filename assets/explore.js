// Compatibility for previously cached article pages and lazy section finders.
import "/assets/find.js?v=bfa1a1084cfa57ee"
if(document.querySelector('#finder[open]') || import.meta.url.endsWith('?v=20261221cg'))document.dispatchEvent(new Event('tsy-terms-needed'))
