import {match} from "./client_match.mjs";
import {compatibility} from "./compatibility.mjs";
import {pathways} from "./accessibility.mjs";
function brief(client,db){
 if(!client.terms?.length&&!client.sectors?.length)throw Error("Investment thesis required");
 const candidates=db.records.filter(r=>r.primary_source&&r.inclusion_decision&&!/exclude|hold|monitor|duplicate|period_research/i.test(r.inclusion_decision));
 const literal=client.terms?.length?match(client,candidates,[],db.edges):[];
 const hits=new Map(literal.map(x=>[x.record_id,x]));
 const items=candidates.flatMap(r=>{
 const fit=compatibility(client,r),hit=hits.get(r.master_record_id);
 if(!hit&&fit.sector!=="HISTORICAL_MATCH")return [];
 const parent=db.channels.find(c=>c.parent.toLowerCase()===String(r.investor_group).toLowerCase())?.parent??null;
 const access=pathways({entity:r.investing_entity,parent},db.internal,db.external,db.channels);
 const advisers=db.edges.filter(e=>e.master_candidates?.length===1&&e.master_candidates[0]===r.master_record_id&&e.adviser_label_id&&e.client_label_id&&e.source_values?.[3]&&!/not.verifiable/i.test(e.source_values?.[4]??""));
 return [{record_id:r.master_record_id,investor:r.investing_entity,target:r.target_or_event,source:r.primary_source,date:r.announcement_date,status:r.transaction_status,admission:r.inclusion_decision,fit,access,transaction_advisers:advisers,score:(hit?.score??0)+(fit.sector==="HISTORICAL_MATCH"?20:0),classification:"HISTORICAL_RELEVANCE_LEAD"}];
 }).sort((a,b)=>b.score-a.score||a.record_id.localeCompare(b.record_id));
 const grouped=new Map();for(const item of items){const k=String(item.investor??"").trim().toLowerCase();if(!k)continue;if(!grouped.has(k))grouped.set(k,{investor:item.investor,score:item.score,records:[]});grouped.get(k).records.push(item)}
 return {client,classification:"RESEARCH_LEADS_NOT_INVESTMENT_RECOMMENDATIONS",shortlist:[...grouped.values()].slice(0,client.limit??10),matched_records:items.length,limitations:["Historical relevance does not establish current appetite or access.","Exact investor labels are not verified legal entity equivalence.","Scores are provisional; no decision-grade promotion."]};
}
export {brief};
