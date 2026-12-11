const norm=x=>String(x??"").normalize("NFKC").toLowerCase().trim();
const taxonomy={AI_DIGITAL:/\b(ai|artificial intelligence|data cent(?:er|re)s?|cloud computing|semiconductor|digital infrastructure)\b/i,ENERGY:/\b(renewables?|solar|wind power|hydrogen|oil and gas|energy|power generation)\b/i,HEALTH:/\b(healthcare|health care|biotech|pharmaceutical|hospital|medical)\b/i,LOGISTICS:/\b(logistics|ports?|shipping|freight|warehousing)\b/i,FINANCE:/\b(fintech|banking|insurance|financial services|asset management)\b/i,REAL_ESTATE:/\b(real estate|property development|commercial property|hotel|hospitality)\b/i,INDUSTRIAL:/\b(manufacturing|industrial|alumini?um|steel|mining|materials)\b/i,CONSUMER:/\b(retail|consumer goods|food|beverage|agriculture)\b/i};
function sectors(r){return Object.entries(taxonomy).filter(([k,re])=>re.test([r.target_or_event,r.verified_claim_scope].filter(Boolean).join(" "))).map(([k])=>k)}
function compatibility(c,r){
 const tags=sectors(r), requested=c.sectors??[];
 const sectorAliases={AI_DIGITAL:"AI_DIGITAL",ENERGY:"ENERGY",HEALTHCARE:"HEALTH",HEALTH:"HEALTH",LOGISTICS:"LOGISTICS",FINANCIAL_SERVICES:"FINANCE",FINANCE:"FINANCE",REAL_ESTATE:"REAL_ESTATE",INDUSTRIALS:"INDUSTRIAL",INDUSTRIAL:"INDUSTRIAL",CONSUMER:"CONSUMER"};
 const canonical=requested.map(x=>sectorAliases[String(x).toUpperCase()]??String(x).toUpperCase());
 const sector=!requested.length?"NOT_REQUESTED":!tags.length?"UNKNOWN":canonical.some(x=>tags.includes(x))?"HISTORICAL_MATCH":"NO_TAG_MATCH";
 const mandate=(c.documentedMandates??[]).some(m=>norm(m.investing_entity)===norm(r.investing_entity)&&m.source_url&&m.as_of&&m.sectors?.some(x=>requested.includes(x)))?"DOCUMENTED_MATCH":"UNKNOWN";
 const type=norm(r.event_type);const instrument=/loan|debt|credit/.test(type)?"DEBT":/equity|stake|share|acquisition/.test(type)?"EQUITY":/fund.commitment|lp.commitment/.test(type)?"FUND_COMMITMENT":"UNKNOWN";
 const instrument_fit=!c.instrument?"NOT_REQUESTED":instrument==="UNKNOWN"?"UNKNOWN":instrument===c.instrument?"HISTORICAL_MATCH":"HISTORICAL_DIFFERENCE";
 const amount=Number(r.investor_amount_millions),scope=norm(r.amount_scope),basis=norm(r.amount_basis);
 const attributable=Number.isFinite(amount)&&amount>0&&/investor.specific|individual.commitment|individual.allocation/.test(scope+" "+basis)&&!/unsplit|unattributed|headline|total.deal|unknown|undisclosed|disposal|sale.proceeds|seller.consideration|ceiling|up to|non.binding|estimated|not.new.capital/.test(scope+" "+basis);
 const ticket=!(Number.isFinite(c.amount_millions)&&c.amount_millions>0)?"NOT_REQUESTED":!attributable||!norm(c.currency)||norm(c.currency)!==norm(r.currency)?"UNKNOWN":amount>=c.amount_millions?"HISTORICAL_TICKET_AT_LEAST_REQUEST":"HISTORICAL_TICKET_BELOW_REQUEST";
 return {sector,tags,mandate,instrument,instrument_fit,ticket,historical_amount:attributable?amount:null,currency:attributable?r.currency:null,stage_fit:"UNKNOWN",current_appetite:"UNKNOWN",decision_grade:false};
}
export {sectors,compatibility};
