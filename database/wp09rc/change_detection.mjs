// GSI OPS-01E: deterministic signal classification, no external dependencies.
const norm=v=>String(v??"").normalize("NFKC").trim().replace(/\s+/g," ").toLowerCase();
const stages=new Set(["ANNOUNCED","CLAIMED","SIGNED","COMPLETED","FUNDED","EXITED","APPOINTED","DEPARTED","ROLE_CHANGED"]);
function key(s){return JSON.stringify([norm(s.kind),norm(s.entity_id),norm(s.event_id),norm(s.field)])}
function state(s){return JSON.stringify([norm(s.status),s.value??null,norm(s.currency),norm(s.amount_scope),norm(s.effective_date)])}
function classify(s,baseline,seen){
 if(!s.entity_id||!s.event_id||!s.field||!s.kind||!s.source_url||!/^https?:\/\//i.test(s.source_url)||!/^\d{4}-\d{2}-\d{2}$/.test(s.publication_date??"")||!stages.has(s.status))return "REVIEW_INCOMPLETE";
 if(s.identity_status!=="RESOLVED")return "REVIEW_IDENTITY";
 if(s.material!==true)return "SUPPRESS_IMMATERIAL";
 if(s.field==="investor_amount"&&s.amount_scope!=="INVESTOR_SPECIFIC")return "REVIEW_AMOUNT_SCOPE";
 const k=key(s),v=state(s),fingerprint=JSON.stringify([k,v]);
 if(seen.has(fingerprint)||baseline.get(k)===v)return "SUPPRESS_DUPLICATE";
 if(baseline.has(k)&&s.contradiction===true)return "REVIEW_CONTRADICTION";
 return "STAGE_QA";
}
function stage(s,baseline,seen){const disposition=classify(s,baseline,seen);if(disposition==="STAGE_QA")seen.add(JSON.stringify([key(s),state(s)]));return {disposition,signal:s,decision_grade:false}}
export {key,state,classify,stage};
