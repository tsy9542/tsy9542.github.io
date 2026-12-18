// A point on a full-size TXO contract is NT$50. This is not the multiplier for every option.
export const point = 50
export function validPrice(p) {
  const step = p < 10 ? .1 : p < 50 ? .5 : p < 500 ? 1 : p < 1000 ? 5 : 10
  return p > 0 && Number.isFinite(p) && (p < 10 ? Number.isInteger(p * 10) : Number.isInteger(p / step))
}
export function payoff(call, k, premium, lots, settlement, costs = 0) {
  const sign = call ? 1 : -1
  const intrinsic = Math.max(0, sign * (settlement - k))
  return {intrinsic, pnl: (intrinsic-premium)*point*lots-costs,
    loss: premium*lots*point+costs, breakeven: k+sign*(premium+costs/(point*lots))}
}
// A single displayed level. ROD rests until the learner cancels. No hidden book.
export function match({buy,limit,opposite,qty,depth,tif}) {
  if (!validPrice(limit) || !Number.isInteger(qty) || qty<1) throw RangeError('Check price and quantity')
  const crosses = buy ? limit>=opposite : limit<=opposite
  const filled = !crosses || (tif==='FOK' && qty>depth) ? 0 : Math.min(depth,qty)
  return {filled,price:filled?opposite:null,rest:tif==='ROD'?qty-filled:0,canceled:tif==='ROD'?0:qty-filled}
}
export function risk(bars) {
  const x=bars.slice(-60).map(b=>b.close)
  if(x.length<2 || x.some(p=>!(p>0) || !Number.isFinite(p)))return null
  const returns=x.slice(1).map((p,i)=>Math.log(p/x[i]))
  const mean=returns.reduce((a,b)=>a+b,0)/returns.length
  let peak=0,worst=0
  const path=x.map(p=>{peak=Math.max(peak,p);const dd=(p/peak-1)*100;worst=Math.min(worst,dd);return dd})
  return {path,worst,ret:(x.at(-1)/x[0]-1)*100,vol:returns.length<2?null:100*Math.sqrt(252*returns.reduce((s,r)=>s+(r-mean)**2,0)/(returns.length-1))}
}
