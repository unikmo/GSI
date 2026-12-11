import {brief} from "./client_brief.mjs";
const norm=x=>String(x??"").normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").trim().replace(/\s+/g," ");
const aliases={"mubadala investment company":"mubadala","qatar investment authority":"qia","abu dhabi investment authority":"adia","public investment fund":"pif","kuwait investment authority":"kia","oman investment authority":"oia"};
function corrected(client,db){
 const base=brief({...client,limit:10000},db), byId=new Map(db.records.map(r=>[r.master_record_id,r])), labels=new Map(db.registry.map(r=>[norm(r.normalized_label),r.institution_label_id]));
 const items=base.shortlist.flatMap(g=>g.records).flatMap(x=>{
 const r=byId.get(x.record_id), type=norm(r.event_type),scope=norm(r.amount_scope),basis=norm(r.amount_basis);
 if(/restructur|intragroup|related.party|divestment|^exit$|office.opening|platform.launch|asset.transfer/.test(type))return [];
 const group=norm(r.investor_group), entity=norm(r.investing_entity), parent=aliases[group]??group;
 const parentKnown=db.channels.some(c=>norm(c.parent)===parent);
 const context=parentKnown?db.internal.filter(v=>norm(v[2])===parent&&v[5]&&v[8]).map(v=>({person_id:v[5],institution:v[3],role:v[7],source:v[8],temporal_status:v[12],scope:"PARENT_CONTEXT_ONLY"})):[];
 const amount=Number(r.investor_amount_millions);
 const positive=/investor.specific|individual.commitment|individual.allocation|(?:qia|pif|adia|mubadala|adq|kia|oia).specific/.test(scope+" "+basis);
 const blocked=/unsplit|unattributed|undisclosed|disposal|sale.proceeds|seller.consideration|ceiling|up to|non.binding|estimated|not.new.capital/.test(scope+" "+basis);
 const ticket=positive&&!blocked&&amount>0&&Number.isFinite(amount)&&norm(r.currency)===norm(client.currency)?{amount_millions:amount,currency:r.currency,comparison:amount>=client.amount_millions?"AT_LEAST_REQUEST":"BELOW_REQUEST",basis:r.amount_scope,status:r.transaction_status}:null;
 const destination=String(r.destination_country??"").trim();const geography=(client.countries??[]).length?(!destination?"UNKNOWN":((client.countries??[]).some(c=>norm(c)===norm(destination))?"MATCH":"OUTSIDE")):"NOT_REQUESTED";
 const instrument=x.fit.instrument_fit;
 const consortium=/\s(?:and|with|alongside)\s|[;/]/.test(entity);
 const score=x.score+(geography==="MATCH"?30:geography==="OUTSIDE"||geography==="UNKNOWN"?-25:0)+(instrument==="HISTORICAL_MATCH"?20:instrument==="HISTORICAL_DIFFERENCE"?-30:0)+(ticket?10:0)-(/mou|memorandum|preliminary|policy/.test(type)?20:0);
 return [{...x,score,geography,entity_label_id:labels.get(entity)??null,parent_label_id:parentKnown?labels.get(parent)??null:null,parent_context:context,investor_structure:consortium?"COMPOSITE_LABEL_NOT_INDIVIDUAL_INVESTOR":"RECORDED_ENTITY_LABEL",ticket,decision_grade:false}];
 }).sort((a,b)=>b.score-a.score||a.record_id.localeCompare(b.record_id));
 const groups=new Map();for(const x of items){const k=norm(x.investor);if(!groups.has(k))groups.set(k,{investor:x.investor,records:[]});groups.get(k).records.push(x)}
 return {scenario:client,matched:items.length,shortlist:[...groups.values()].slice(0,client.limit??10),classification:"HISTORICAL_LEADS_ONLY"};
}
export {corrected};
