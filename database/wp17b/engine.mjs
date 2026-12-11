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
const sectorPatterns={AI_DIGITAL:/\b(ai|artificial intelligence|data cent(?:er|re)s?|cloud|semiconductor|digital infrastructure)\b/i,TECHNOLOGY:/\b(technology|cyber ?security|information security|software|digital|ai|artificial intelligence|data cent(?:er|re)s?)\b/i,ENERGY:/\b(energy|renewable|solar|wind|hydrogen|power generation)\b/i,HEALTHCARE:/\b(healthcare|health care|biotech|pharmaceutical|hospital|medical)\b/i,LOGISTICS:/\b(logistics|port|shipping|freight|warehousing|mobility)\b/i,FINANCIAL_SERVICES:/\b(fintech|banking|insurance|financial services|asset management)\b/i,INDUSTRIALS:/\b(industrial|manufacturing|automation|materials|steel|mining)\b/i,INFRASTRUCTURE:/\b(infrastructure|data cent(?:er|re)|water|utilities|transport|energy|power|renewable)\b/i,EDUCATION:/\b(education|school|university|learning)\b/i,CONSUMER:/\b(consumer|retail|food|beverage|agriculture)\b/i};
const countryAliases={"uae":"united arab emirates","uk":"united kingdom","us":"united states","usa":"united states"};
const canonicalCountry=x=>countryAliases[norm(x)]??norm(x);
const profileCandidates=(client,profiles)=>{
 const requested=(client.sectors??[]).map(x=>String(x).toUpperCase());
 const terms=(client.terms??[]).join(" ");
 const termSector=Object.entries(sectorPatterns).filter(([,re])=>re.test(terms)).map(([k])=>k);
 if((client.terms??[]).length&&!termSector.length)return [];
 const sectors=[...new Set([...termSector,...requested.filter(k=>sectorPatterns[k])])];
 if(!sectors.length)return [];
 return profiles.flatMap(p=>{
  const actor=p.actor??p.institution??p.manager, source=p.source??p.source_url;
  const strategy=[p.strategy,p.scope,p.routes,p.sectors,p.geography].filter(Boolean).flat().join(" "), geo=Array.isArray(p.geography)?p.geography.join(" "):String(p.geography??"");
  if(!actor||!sourceURL(source)||!sectors.some(k=>sectorPatterns[k]?.test(strategy)))return [];
  const sector=sectors.find(k=>sectorPatterns[k]?.test(strategy));
  const global=/global|international|worldwide/i.test(geo);
  const gccCountries=["saudi arabia","united arab emirates","qatar","kuwait","bahrain","oman"];
  const local=(/gcc|mena|middle east|regional/i.test(geo)&&(client.countries??[]).some(x=>gccCountries.includes(canonicalCountry(x))))||(client.countries??[]).some(x=>canonicalCountry(geo).includes(canonicalCountry(x)));
  if(!global&&!local)return [];
  return [{investor:actor,investor_type:p.capital_type??"SOVEREIGN_OR_PUBLIC_INSTITUTION",ownership_layer:p.ownership_layer??"NOT_ESTABLISHED",classification:"PUBLIC_STRATEGY_SECTOR_CONTEXT",sector,geography:global?"GLOBAL_MANDATE_CONTEXT":"GEOGRAPHY_CONTEXT_MATCH",strategy:p.strategy??p.scope,source,publication_date:p.statement_date??null,current_appetite:"NOT_ESTABLISHED",ticket:"UNKNOWN",decision_grade:false}];
 }).filter((x,i,a)=>a.findIndex(y=>norm(y.investor)===norm(x.investor)&&y.sector===x.sector)===i);
};
export const phrase=(text,term)=>!!norm(term)&&(" "+norm(text)+" ").includes(" "+norm(term)+" ");
export function currentRole(r){const s=String(r["Temporal status"]??"");const role=String(r.Role??"");return /^(CURRENT|CURRENT_CONFIRMED|VERIFIED_CURRENT)$/.test(s)&&!/former|historical|counsel|lawyer|attorney|\b(?:19\d\d|20[012][0-4])\b/i.test(role+" "+s)&&!!r["Source URL as recorded"];}
const layers=["wp10a/wp10b_run1","wp10a/wp10b_run2","wp12a/wp12b_run1","wp12a/wp12b_run2","wp13a/opportunities_run1","wp13a/opportunities_run2"];
export function loadIntegrated(read,signalPaths){const db=loadSnapshot(read);const json=p=>JSON.parse(read("database/"+p+".json"));return {db,regional:[1,2,3].map(i=>json("wp19a/regional_transactions_run"+i)),layers:layers.map(json),ownership:json("wp12a/ecosystem_source_snapshots"),mandateHistory:json("wp10a/mandate_reconciliation"),history:json("wp09rc/signal_history"),managerUniverse:json("wp22/regional_manager_discovery_v1"),privateProfiles:json("wp22/manager_strategy_profiles_v1"),signals:signalPaths.map(path=>({path,data:JSON.parse(read(path))}))};}
export function assess(client,snapshot){
 const {db,layers,ownership,mandateHistory,history,signals}=snapshot;
 const managerRows=snapshot.managerUniverse?.rows??[];
 const terms=(client.terms??[]).filter(t=>norm(t).length>=3);
 const people=new Map(db.people.map(p=>[p["Person ID"],p]));
 const byId=new Map(db.records.map(r=>[r.master_record_id,r]));
 const profiles=layers.slice(0,2).flatMap(x=>x.profiles);
 const knownCountries=new Set(["saudi arabia","united arab emirates","qatar","kuwait","bahrain","oman","germany","united kingdom","united states","india","malaysia","spain","france","italy","switzerland","netherlands","singapore","japan","china","australia","canada","brazil","south africa","egypt","turkey","türkiye","rwanda","indonesia","thailand","pakistan","kenya","nigeria","morocco","jordan","israel","ireland","sweden","norway","denmark","finland","poland","austria","belgium","luxembourg","portugal","greece","czech republic","romania","hungary","new zealand","mexico","argentina","chile"]);
 const invalidGeography=(client.countries??[]).some(x=>!knownCountries.has(canonicalCountry(x)));
 const historical=corrected({...client,limit:10000},db);
 const geography_unverified=historical.shortlist.flatMap(g=>g.records.filter(x=>x.geography==="UNKNOWN").map(x=>({investor:g.investor,record_id:x.record_id,target:x.target,geography:"UNKNOWN",classification:"UNVERIFIED_GEOGRAPHY_NOT_A_MATCH",decision_grade:false})));
 const shortlist=historical.shortlist.flatMap(g=>{
 const records=g.records.filter(x=>{const r=byId.get(x.record_id);return !invalidGeography&&sourceURL(r.primary_source)&&x.geography!=="UNKNOWN"&&eligibility(client,r,x,profiles).status!=="EXCLUDED";}).map(x=>{
 const r=byId.get(x.record_id);
 const roles=db.roles.filter(p=>norm(p["Institution label"])===norm(r.investing_entity)&&people.has(p["Person ID"])&&currentRole(p)).map(p=>({person_id:p["Person ID"],name:p.Name,role:p.Role,institution:p["Institution label"],source:p["Source URL as recorded"],temporal_status:p["Temporal status"],authority:"NOT_ESTABLISHED"}));
 const professional=accessIntelligence(r.investing_entity,db,managerRows);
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
 const regional_evidence=invalidGeography?[]:regionalLeads(client,snapshot.regional);
 const mandate_candidates=invalidGeography?[]:[...profileCandidates(client,profiles),...profileCandidates(client,snapshot.privateProfiles?.profiles??[])].filter(x=>!exclusion(client,x.investor,profiles));
 const result={institutional_structures:structures(snapshot,[...names,...regional_evidence.map(r=>r.manager)]),regional_evidence,mandate_candidates,geography_unverified,regional_coverage:regionalCoverage(db,managerRows),matched:shortlist.reduce((n,g)=>n+g.records.length,0)+mandate_candidates.length+regional_evidence.length,shortlist,commercial,timing,ownership_context:context,mandate_context,history_status:history.status,decision_grade:false,classification:"INTERNAL_RESEARCH_LEADS_ONLY"};
 result.evidence_audit=auditOutput(result,db);if(result.evidence_audit.issues.length)throw Error("Evidence integrity gate failed");return result;
}
