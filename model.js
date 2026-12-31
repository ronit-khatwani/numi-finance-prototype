const spec = {"slug": "numi-finance", "company": "Numi Finance", "brand": "Daybrief", "kind": "finance", "dark": "#122D35", "accent": "#BBF4CC", "source": "https://www.numi.finance/careers", "purpose": "Personal finance briefing, with read-only insights and informed approvals.", "hero": "Today's money briefing", "value": "AED 24,680", "caption": "Illustrative account balance", "section": "Review suggested moves", "done": "Reviewed", "action": "Review", "unit": "AED", "items": [{"title": "Emergency cushion", "meta": "Savings / suggested allocation", "amount": 800.0, "detail": "Explainable suggestion based on sample surplus. No money moves; review only.", "display": "AED 800"}, {"title": "Upcoming rent", "meta": "Bill due 5 Jan", "amount": 4200.0, "detail": "See upcoming obligations before making a decision.", "display": "AED 4,200"}, {"title": "Subscription review", "meta": "Recurring expense", "amount": 79.0, "detail": "Flag a recurring charge for review; no cancellation is performed.", "display": "AED 79"}]};
function initial(){return {items:spec.items.map((i,id)=>({...i,id,done:false,note:'',quantity:0})),history:[]}}
function reduce(state,action){
 if(action.type==='reset')return initial();
 if(!['complete','undo'].includes(action.type)||!state.items.some(i=>i.id===action.id))return state;
 const quantity=Math.min(20,Math.max(1,Math.floor(Number(action.quantity)||1)));
 const items=state.items.map(i=>i.id===action.id?(action.type==='undo'?{...i,done:false,quantity:0,note:''}:{...i,done:true,quantity:spec.kind==='commerce'?quantity:1,note:String(action.note||'').slice(0,280)}):i);
 return {items,history:[...state.history,{id:action.id,type:action.type}]};
}
function summary(state){
 const done=state.items.filter(i=>i.done);return {done:done.length,pending:state.items.length-done.length,quantity:done.reduce((n,i)=>n+i.quantity,0),total:Math.round(done.reduce((n,i)=>n+i.amount*i.quantity,0)*100)/100}
}
function filterItems(state,query='',filter='All'){
 const q=String(query).trim().toLowerCase();return state.items.filter(i=>(filter==='All'||(filter==='Done'?i.done:!i.done))&&[i.title,i.meta,i.detail,i.note].some(s=>s.toLowerCase().includes(q)));
}
module.exports={spec,initial,reduce,summary,filterItems};
