const norm=x=>String(x??"").normalize("NFKC").toLowerCase().trim();
const groups={"investcorp":"REGIONAL_PE_MANAGER","gulf capital":"REGIONAL_PE_MANAGER","jadwa investment":"REGIONAL_ASSET_MANAGER","arcapita":"REGIONAL_PE_MANAGER","fajr capital":"REGIONAL_PE_MANAGER","aliph capital":"REGIONAL_PE_MANAGER","shorooq":"REGIONAL_PRIVATE_MARKETS_MANAGER","raed ventures":"REGIONAL_VC_MANAGER","global ventures":"REGIONAL_VC_MANAGER","beco capital":"REGIONAL_VC_MANAGER"};
export function investorCategory(actor,managerRows=[]){
 const row=managerRows.find(x=>norm(x.manager)===norm(actor)||((x.aliases??[]).some(a=>norm(a)===norm(actor))));
 const known=groups[norm(actor)];
 if(!row)return known??"OTHER_OR_UNCLASSIFIED";
 const layer=row.intelligence_layer??"",entity=row.entity_layer??"",type=norm(row.capital_type);
 if(/PUBLIC_CAPITAL_PROVIDER|PUBLIC_LP_OR_PROGRAMME|SOVEREIGN_BACKED_PUBLIC_FUND/.test(layer)||/SOVEREIGN_INVESTOR|PUBLIC_OR_SOVEREIGN_BACKED|SOVEREIGN_BACKED_SEPARATE_LAYER/.test(row.ownership_layer??""))return "PUBLIC_CAPITAL_INTERMEDIARY";
 if(entity==="HISTORICAL_PREDECESSOR"||layer==="HISTORICAL_PREDECESSOR")return "HISTORICAL_MANAGER_PREDECESSOR";
 if(entity==="MUBADALA_ANCHOR_SHAREHOLDER_NOT_SOVEREIGN_FUND"||entity==="DIRECT_PRIVATE_INVESTMENT_PLATFORM")return "REGIONAL_DIRECT_PRIVATE_INVESTMENT_PLATFORM";
 if(["PUBLIC_CAPITAL_PROGRAMME","PUBLIC_VC_PLATFORM"].includes(entity))return "PUBLIC_CAPITAL_INTERMEDIARY";
 if(entity==="CORPORATE_VENTURE_PLATFORM")return "CORPORATE_VC_PLATFORM";
 if(entity==="VENTURE_BUILDER_NOT_PE_VC_GP")return "VENTURE_BUILDER_NOT_PE_VC_GP";
 if(entity==="ANGEL_INVESTMENT_PLATFORM")return "ANGEL_INVESTMENT_PLATFORM";
 if(entity==="VENTURE_CAPITAL_FUND_VEHICLE")return "REGIONAL_VC_FUND_VEHICLE";
 if(entity==="PRIVATE_MARKETS_INVESTMENT_PLATFORM")return "REGIONAL_PRIVATE_MARKETS_PLATFORM";
 if(entity==="REGULATED_INVESTMENT_MANAGER_LEAD")return "REGULATED_INVESTMENT_MANAGER_LEAD";
 if(layer==="DIRECT_PE_INVESTOR_REPORTED_2025"||entity==="DIRECT_PE_INVESTOR"||entity==="DIRECT_PRIVATE_EQUITY_INVESTOR")return "REGIONAL_DIRECT_PE_INVESTOR";
 if(["PRIVATE_EQUITY_AND_PRIVATE_CREDIT_MANAGER","BAHRAIN_PRIVATE_CAPITAL_MANAGER","INFRASTRUCTURE_PE_MANAGER","PRIVATE_EQUITY_FUND_MANAGER","OMAN_PE_FUND_MANAGER"].includes(entity))return "REGIONAL_PE_MANAGER";
 if(["OMAN_VC_MANAGER","QATAR_VC_MANAGER","VENTURE_CAPITAL_FUND_MANAGER"].includes(entity))return "REGIONAL_VC_MANAGER";
 if(entity==="VENTURE_CAPITAL_FUND_MANAGER_OR_ACCELERATOR")return "REGIONAL_VC_MANAGER_CANDIDATE";
 if(entity==="PRIVATE_CREDIT_MANAGER")return "REGIONAL_PRIVATE_CREDIT_MANAGER";
 if(entity==="PRIVATE_CREDIT_FUND_MANAGER")return "REGIONAL_PRIVATE_CREDIT_MANAGER_CANDIDATE";
 if(entity==="REAL_ASSET_PRIVATE_MARKETS_MANAGER")return "REGIONAL_REAL_ASSET_MANAGER";
 if(entity==="OMAN_VC_FUND_VEHICLE")return "REGIONAL_VC_FUND_VEHICLE";
 if(entity==="GOVERNMENT_BACKED_VC_FUND_VEHICLE")return "PUBLIC_CAPITAL_INTERMEDIARY";
 if(["REGULATED_FUND_MANAGER_LEAD","REGULATED_INVESTMENT_COMPANY_STRATEGY_UNVERIFIED","REGULATED_SME_FUND_MANAGER_LEAD"].includes(entity)||layer==="REGULATED_FUND_MANAGER_DISCOVERY")return "REGULATED_FUND_MANAGER_LEAD";
 if(layer==="KUWAIT_REGULATED_INVESTMENT_COMPANY_LEAD")return "REGULATED_INVESTMENT_COMPANY_LEAD";
 if(["UAE_MANAGER_OR_PLATFORM_DISCOVERY","QATAR_VC_MANAGER_DISCOVERY","BAHRAIN_MANAGER_DISCOVERY","BAHRAIN_MANAGER_DISCOVERY_LEAD"].includes(layer)||entity==="REGIONAL_MANAGER_DISCOVERY_LEAD"||entity==="BAHRAIN_MANAGER_DISCOVERY_LEAD")return "REGIONAL_MANAGER_DISCOVERY_LEAD";
 if(/private debt|venture debt/.test(type))return "REGIONAL_PRIVATE_CREDIT_MANAGER_CANDIDATE";
 if(layer==="FUND_MANAGER_DISCOVERY_SVC_2025"){
  if(/venture capital|\\bvc\\b/.test(type))return "REGIONAL_VC_MANAGER_CANDIDATE";
  if(/private debt|venture debt/.test(type))return "REGIONAL_PRIVATE_CREDIT_MANAGER_CANDIDATE";
  if(/private equity|\\bpe\\b|growth|buyout/.test(type))return "REGIONAL_PE_MANAGER_CANDIDATE";
 }
 if(layer==="OMAN_PRIVATE_MANAGER_OR_FUND_VEHICLE"){
  if(/venture capital|\\bvc\\b/.test(type))return "REGIONAL_VC_MANAGER";
  if(/private equity|\\bpe\\b/.test(type))return "REGIONAL_PE_MANAGER";
 }
 return known??"REGIONAL_MANAGER_DISCOVERY_LEAD";
}
export function accessIntelligence(actor,db,managerRows=[]){const people=new Map(db.people.map(p=>[p["Person ID"],p]));const labels=db.registry.filter(r=>norm(r.normalized_label)===norm(actor));const rows=db.roles.filter(r=>norm(r["Institution label"])===norm(actor)&&people.has(r["Person ID"])&&/^https?:\/\//.test(r["Source URL as recorded"]??""));const roles=rows.map(r=>{const temporal=r["Temporal status"]??"",role=r.Role??"";const historical=/historical|former|departed|resigned/i.test(temporal+" "+role);const current=/^(CURRENT|CURRENT_CONFIRMED|VERIFIED_CURRENT)$/.test(temporal)&&!historical&&!/\b(?:19\d\d|20[012][0-4])\b/.test(role);const advisory=/counsel|attorney|lawyer|adviser|advisor/i.test(role);return {person_id:r["Person ID"],name:r.Name,role,institution:r["Institution label"],source:r["Source URL as recorded"],temporal_status:temporal,validity:historical?"HISTORICAL":current?"CURRENT_RECORDED":"UNVERIFIED",authority:"NOT_ESTABLISHED",approach_eligible:current&&!advisory,contact_permission:"NOT_ESTABLISHED"};});const blocked=new Set(roles.filter(r=>r.validity==="HISTORICAL"&&/former|departed|resigned/i.test(r.temporal_status+" "+r.role)).map(r=>r.person_id));for(const r of roles)if(blocked.has(r.person_id))r.approach_eligible=false;return {actor,category:investorCategory(actor,managerRows),label_ids:labels.map(r=>r.institution_label_id),roles:roles.filter(r=>r.approach_eligible),context:roles.filter(r=>!r.approach_eligible),public_channels:db.channels.filter(c=>norm(c.parent)===norm(actor)&&c.source),access:"NOT_ESTABLISHED",decision_grade:false};}
export function regionalCoverage(db,managerRows=[]){const all=new Map(Object.entries(groups).map(([actor,category])=>[actor,{actor,category}]));for(const row of managerRows){const actor=norm(row.manager);if(!all.has(actor))all.set(actor,{actor:row.manager,category:investorCategory(row.manager,managerRows)});else all.get(actor).actor=row.manager;}return [...all.values()].map(x=>({...x,role_evidence:db.roles.filter(r=>norm(r["Institution label"])===norm(x.actor)).length,investment_records:db.records.filter(r=>norm(r.investing_entity)===norm(x.actor)||norm(r.investor_group)===norm(x.actor)).length}));}
