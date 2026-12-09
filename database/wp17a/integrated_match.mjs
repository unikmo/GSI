import {corrected} from "../wp09re/corrected_match.mjs";
const norm=x=>String(x??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
const hit=(text,terms)=>terms.filter(t=>(" "+norm(text)+" ").includes(" "+t+" "));
function route(client,db,layers,capitalMatcher=corrected){
 const terms=[...new Set((client.terms??[]).map(norm).filter(t=>t.length>=3))];if(!terms.length)throw Error("Specific capability terms required");
 const [m1,m2,o1,o2,p1,p2]=layers;
 const all=[...o1.rows,...o2.rows,...p1.rows,...p2.rows];
 const superseded=new Set(p1.rows.map(r=>r.prior_record).filter(Boolean));
 const rows=all.filter(r=>!superseded.has(r.id)&&r.source);
 const enrich=r=>({...r,decision_grade:false,active_tender:false,matched_terms:hit([r.subject,r.claim].join(" "),terms),eligibility_status:"REQUIRES_CLIENT_SPECIFIC_VERIFICATION"});
 const leads=rows.map(enrich).filter(r=>r.matched_terms.length);
 const customers=leads.filter(r=>["PUBLISHED_LOCALISATION_LEAD","LOCALISATION_LEAD","STRATEGIC_NEED","EXPIRED_TENDER_SAMPLE"].includes(r.type??r.stage)).map(r=>({...r,classification:(r.type==="EXPIRED_TENDER_SAMPLE"?"HISTORICAL_DEMAND_ONLY":"POTENTIAL_DEMAND_NOT_PURCHASE_ORDER")}));
 const partnerships=leads.filter(r=>["FRAMEWORK_AGREEMENT","PARTNERSHIP_ANNOUNCED","CONSTRUCTION_PARTNERSHIP","EXPLORATORY_MOU","EXPLORATORY_PARTNERSHIP","STRATEGIC_PARTNERSHIP","PUBLISHED_LOCALISATION_LEAD","LOCALISATION_LEAD"].includes(r.type??r.stage)).map(r=>({...r,classification:"PARTNERSHIP_CONTEXT_NOT_OFFER"}));
 const ids=new Set([...customers,...partnerships].map(r=>r.canonical_id).filter(Boolean));
 const access=rows.filter(r=>["SUPPLIER_CHANNEL","ELIGIBILITY_RULE","LOCALISATION_RULE","INVESTOR_CHANNEL"].includes(r.type??r.stage)).filter(r=>r.canonical_id&&ids.has(r.canonical_id)).map(r=>({...r,classification:"PUBLIC_CHANNEL_OR_RULE_NOT_ACCESS_CONFIRMED",decision_grade:false}));
 const mandates=[...m1.profiles,...m2.profiles].map(r=>({...r,matched_terms:hit([r.strategy,r.scope,r.routes].join(" "),terms),decision_grade:false,current_appetite:"NOT_ESTABLISHED"})).filter(r=>r.matched_terms.length).map(r=>({...r,ticket_comparison:Array.isArray(r.ticket_usd_millions)&&client.currency==="USD"&&Number.isFinite(client.amount_millions)?(client.amount_millions>=r.ticket_usd_millions[0]&&client.amount_millions<=r.ticket_usd_millions[1]?"WITHIN_PUBLISHED_RANGE":"OUTSIDE_PUBLISHED_RANGE"):"NOT_COMPARABLE",classification:"PUBLIC_STRATEGY_CONTEXT_ONLY"}));
 return {capital:{historical:capitalMatcher(client,db),mandates},customers,partnerships,accessibility:access,limitations:["Literal capability matching; no inferred ownership or authority","No active tender verified","Commercial geography and localisation require separate eligibility review"],decision_grade:false};
}
export {route};