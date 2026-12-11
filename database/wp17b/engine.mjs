import {structures} from "../wp19b/structures.mjs";
import {regionalLeads} from "../wp19a/regional.mjs";
import {loadSnapshot} from "../../lib/gsi/snapshot-core.mjs";
import {corrected} from "../wp09re/corrected_match.mjs";
import {sourceURL,ticketGate,auditOutput} from "../wp18c/evidence.mjs";
import {enrichCommercial} from "../wp13c/commercial.mjs";
import {accessIntelligence,regionalCoverage} from "../wp17d/access.mjs";
import {eligibility,exclusion} from "../wp17c/eligibility.mjs";
import {route} from "../wp17a/integrated_match.mjs";
const norm=x=>String(x??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
export const phrase=(text,term)=>!!norm(term)&&(" "+norm(text)+" ").includes(" "+norm(term)+" ");
export function currentRole(r){const s=String(r["Temporal status"]??"");const role=String(r.Role??"");return /^(CURRENT|CURRENT_CONFIRMED|VERIFIED_CURRENT)$/.test(s)&&!/former|historical|counsel|lawyer|attorney|\b(?:19\d\d|20[012][0-4])\b/i.test(role+" "+s)&&!!r["Source URL as recorded"];}
const layers=["wp10a/wp10b_run1","wp10a/wp10b_run2","wp12a/wp12b_run1","wp12a/wp12b_run2","wp13a/opportunities_run1","wp13a/opportunities_run2"];
export function loadIntegrated(read,signalPaths){const db=loadSnapshot(read);const json=p=>JSON.parse(read("database/"+p+".json"));return {db,regional:[1,2,3].map(i=>json("wp19a/regional_transactions_run"+i)),layers:layers.map(json),ownership:json("wp12a/ecosystem_source_snapshots"),mandateHistory:json("wp10a/mandate_reconciliation"),history:json("wp09rc/signal_history"),signals:signalPaths.map(path=>({path,data:JSON.parse(read(path))}))};}
export function assess(client,snapshot){
 const {db,layers,ownership,mandateHistory,history,signals}=snapshot;
 const terms=(client.terms??[]).filter(t=>norm(t).length>=3);
 const people=new Map(db.people.map(p=>[p["Person ID"],p]));
 const byId=new Map(db.records.map(r=>[r.master_record_id,r]));
 const profiles=layers.slice(0,2).flatMap(x=>x.profiles);
 const historical=corrected({...client,limit:10000},db);
 const geography_unverified=historical.shortlist.flatMap(g=>g.records.filter(x=>x.geography==="UNKNOWN").map(x=>({investor:g.investor,record_id:x.record_id,target:x.target,geography:"UNKNOWN",classification:"UNVERIFIED_GEOGRAPHY_NOT_A_MATCH",decision_grade:false})));\n const shortlist=historical.shortlist.flatMap(g=>{
 const records=g.records.filter(x=>{const r=byId.get(x.record_id);return sourceURL(r.primary_source)&&(!(client.countries??[]).length||x.geography==="MATCH")&&eligibility(client,r,x,profiles).status!=="EXCLUDED";}).map(x=>{
 const r=byId.get(x.record_id);
 const roles=db.roles.filter(p=>norm(p["Institution label"])===norm(r.investing_entity)&&people.has(p["Person ID"])&&currentRole(p)).map(p=>({person_id:p["Person ID"],name:p.Name,role:p.Role,institution:p["Institution label"],source:p["Source URL as recorded"],temporal_status:p["Temporal status"],authority:"NOT_ESTABLISHED"}));
 const professional=accessIntelligence(r.investing_entity,db);
 return {...x,professional,eligibility:eligibility(client,r,x,profiles),ticket:ticketGate(r,x.ticket),current_appetite:"NOT_ESTABLISHED",parent_context:[],access:{...x.access,roles:professional.roles,parentRoles:[],advisers:[],access:"NOT_ESTABLISHED"},transaction_advisers:x.transaction_advisers,decision_grade:false};});
 return records.length?[{...g,records}]:[];}).slice(0,client.limit??10);
 let commercial=terms.length?route(client,db,layers,()=>({shortlist:[],matched:0})):{customers:[],partnerships:[],accessibility:[],capital:{mandates:[]}};
 commercial=enrichCommercial(client,commercial,signals);
 commercial.capital.mandates=commercial.capital.mandates.filter(m=>sourceURL(m.source)&&!exclusion(client,m.actor,profiles));
 commercial.customers=commercial.customers.filter(m=>sourceURL(m.source));commercial.partnerships=commercial.partnerships.filter(m=>sourceURL(m.source));
 const names=shortlist.map(g=>g.investor);
 const related=s=>!(client.do_not_approach??[]).some(a=>[s.parent,s.vehicle,s.target].some(b=>norm(a)===norm(b)))&&(!(client.countries??[]).length||(client.countries??[]).some(c=>[s.geography,...(s.geographies??[])].some(g=>norm(c)===norm(g))))&&(names.some(n=>norm(n)===norm(s.parent)||norm(n)===norm(s.vehicle))||terms.some(t=>phrase([s.target,s.claim,s.geography].join(" "),t)));
 const timing=signals.flatMap(({path,data})=>(Array.isArray(data)?data:[data]).filter(s=>related(s)&&s.publication_date&&(s.source_urls??[s.source_url]).length&&(s.source_urls??[s.source_url]).every(sourceURL)).map(s=>({path,publication_date:s.publication_date,target:s.target??null,state:s.state??s.status,source:s.source_urls??[s.source_url],classification:"STAGED_PENDING_QA",decision_grade:false})));
 const context=ownership.snapshots.flatMap(s=>s.values.slice(1).filter(row=>names.some(n=>row.some(v=>norm(v)===norm(n)))).map(row=>({sheet:s.sheet,values:row,classification:"OWNERSHIP_CONTEXT_NOT_DEMAND"})));
 const mandate_context=mandateHistory.snapshots.flatMap(s=>s.values.slice(1).filter(row=>names.some(n=>norm(row[1])===norm(n))&&/^https?:/.test(row[4]??"")).map(row=>({record_id:row[0],actor:row[1],statement:row[2],date:row[3],source:row[4],classification:"HISTORICAL_CONTEXT",current_appetite:"NOT_ESTABLISHED"})));
 const regional_evidence=regionalLeads(client,snapshot.regional);
 const result={institutional_structures:structures(snapshot,[...names,...regional_evidence.map(r=>r.manager)]),regional_evidence,geography_unverified,regional_coverage:regionalCoverage(db),matched:shortlist.reduce((n,g)=>n+g.records.length,0),shortlist,commercial,timing,ownership_context:context,mandate_context,history_status:history.status,decision_grade:false,classification:"INTERNAL_RESEARCH_LEADS_ONLY"};
 result.evidence_audit=auditOutput(result,db);if(result.evidence_audit.issues.length)throw Error("Evidence integrity gate failed");return result;
}
