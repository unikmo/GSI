const norm=x=>String(x??"").normalize("NFKC").toLowerCase().trim();
const exact=(a,b)=>norm(a)===norm(b);
export function exclusion(client,actor,profiles){
 if((client.do_not_approach??[]).some(a=>exact(a,actor)))return {reason:"CLIENT_EXCLUSION",source:null};
 const p=profiles.find(p=>exact(p.actor,actor));if(!p)return null;
 const countries=(client.countries??[]).map(norm),type=norm(client.deal_type),terms=(client.terms??[]).map(norm);
 if(exact(actor,"Sanabil")&&((countries.includes("saudi arabia")&&["listed_equity","private_placement","private_equity_auction","direct_real_estate"].includes(type))||(client.instrument==="FUND_COMMITMENT"&&client.placement_agent===true)))return {reason:"PUBLISHED_SANABIL_EXCLUSION",source:p.source};
 if(exact(actor,"Future Fund Oman")&&(countries.length&&!countries.includes("oman")||type==="direct_project"&&((client.sectors??[]).includes("REAL_ESTATE")||terms.some(t=>["oil","gas","oil and gas"].includes(t)))))return {reason:"PUBLISHED_OMAN_SCOPE_EXCLUSION",source:p.source};
 if(["IDG Oman Sustainable Fund","eWTP Oman Sustainable Fund","Templewater Oman Localization Fund"].some(a=>exact(a,actor))&&countries.length&&!countries.includes("oman"))return {reason:"PUBLISHED_OMAN_DEPLOYMENT_SCOPE",source:p.source};
 return null;
}
export function stageOf(record){const s=norm([record.event_type,record.verified_claim_scope].join(" "));if(/\b(seed|series a|early.stage)\b/.test(s))return "EARLY";if(/\b(growth equity|growth capital|series [b-f])\b/.test(s))return "GROWTH";if(/\b(buyout|leveraged buyout)\b/.test(s))return "BUYOUT";if(/\b(project finance)\b/.test(s))return "PROJECT_FINANCE";return null;}
export function eligibility(client,record,lead,profiles){const blocked=exclusion(client,record.investing_entity,profiles);if(blocked)return {status:"EXCLUDED",...blocked};if(lead.geography==="OUTSIDE_OR_UNKNOWN"||lead.fit.instrument_fit==="HISTORICAL_DIFFERENCE"||lead.fit.sector==="NO_TAG_MATCH")return {status:"EXCLUDED",reason:"HISTORICAL_DIMENSION_CONFLICT"};const stage=stageOf(record);if(client.stage&&stage&&client.stage!==stage)return {status:"EXCLUDED",reason:"HISTORICAL_STAGE_CONFLICT"};const unknown=[];if(client.instrument&&lead.fit.instrument_fit!=="HISTORICAL_MATCH")unknown.push("instrument");if(client.sectors?.length&&lead.fit.sector!=="HISTORICAL_MATCH")unknown.push("sector");if(client.stage&&!stage)unknown.push("stage");return {status:unknown.length?"UNVERIFIED_COMPATIBILITY":"HISTORICAL_COMPATIBILITY",unknown,stage,classification:"HISTORICAL_PRECEDENT",current_appetite:"NOT_ESTABLISHED",available_capital:null};}
