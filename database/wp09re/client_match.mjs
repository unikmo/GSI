const norm=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
const containsPhrase=(text,term)=>!!norm(term)&&(" "+norm(text)+" ").includes(" "+norm(term)+" ");
function match(client,records,roles,edges){
 const terms=(client.terms??[]).map(norm).filter(Boolean);
 if(!terms.length)throw Error("Client investment thesis terms required");
 return records.flatMap(r=>{
  const decision=norm(r.inclusion_decision);
  if(!decision||/exclude|hold|monitor|duplicate|period research/.test(decision)||!r.primary_source)return [];
  const hits=terms.filter(t=>containsPhrase(r.target_or_event,t));
  if(!hits.length)return [];
  const geo=(client.countries??[]).some(c=>norm(c)===norm(r.destination_country));
  const exactRoles=roles.filter(x=>norm(x.institution)===norm(r.investing_entity)&&x.source_url&&x.person_id);
  const advisers=edges.filter(x=>x.master_candidates?.length===1&&x.master_candidates[0]===r.master_record_id&&x.adviser_label_id&&x.client_label_id&&x.source_values?.[3]&&!/not.verifiable/i.test(x.source_values?.[4]??""));
  return [{record_id:r.master_record_id,investor:r.investing_entity,target:r.target_or_event,score:Math.min(60,hits.length*20)+(geo?20:0),matched_terms:hits,geography_match:geo,source:r.primary_source,status:r.transaction_status,admission:r.inclusion_decision,roles:exactRoles,advisers,classification:"HISTORICAL_RELEVANCE_LEAD",current_appetite:"UNKNOWN",access:"NOT_ESTABLISHED",decision_grade:false}];
 }).sort((a,b)=>b.score-a.score||a.record_id.localeCompare(b.record_id));
}
export {match};
