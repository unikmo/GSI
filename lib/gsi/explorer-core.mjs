import {transactionCategory} from "./status-categories.mjs";
const norm=x=>String(x??"").trim().toLowerCase();
function explore(records,q={},sectorFn=()=>[]){
 const query=norm(q.q), investor=norm(q.investor),country=norm(q.country),status=norm(q.status),sector=String(q.sector??"");
 const matched=records.filter(r=>(!query||[r.target_or_event,r.investing_entity,r.investor_group,r.master_record_id].some(v=>norm(v).includes(query)))&&(!investor||norm(r.investor_group)===investor)&&(!country||norm(r.destination_country)===country)&&(!status||norm(transactionCategory(r.transaction_status))===status)&&(!sector||sectorFn(r).includes(sector)));
 const page=Math.max(1,Math.min(10000,Math.floor(Number(q.page)||1))),size=25;
 return {total:matched.length,page,pages:Math.ceil(matched.length/size),rows:matched.slice((page-1)*size,page*size),facets:Object.fromEntries(["investor_group","destination_country","transaction_status"].map(k=>[k,[...new Set(records.map(r=>k==='transaction_status'?transactionCategory(r[k]):r[k]).filter(Boolean))].sort()]))};
}
function detail(records,id){return records.find(r=>r.master_record_id===id)??null}
export {explore,detail};
