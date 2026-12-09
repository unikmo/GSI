const norm=s=>String(s??"").normalize("NFKC").trim().toLowerCase();
function pathways(query,internal,external,channels){
 const entity=norm(query.entity),parent=norm(query.parent);
 const roles=internal.filter(r=>entity&&norm(r[3])===entity&&r[5]&&r[8]).map(r=>({map_id:r[0],person_id:r[5],name:r[4],function:r[6],role:r[7],source:r[8],temporal_status:r[12],scope:"EXACT_ENTITY",authority:"NOT_ESTABLISHED"}));
 const parentRoles=internal.filter(r=>parent&&norm(r[2])===parent&&norm(r[3])!==entity&&r[5]&&r[8]).map(r=>({map_id:r[0],person_id:r[5],name:r[4],institution:r[3],role:r[7],source:r[8],temporal_status:r[12],scope:"PARENT_CONTEXT_ONLY"}));
 const advisers=external.filter(r=>parent&&norm(r[2])===parent&&r[3]&&r[7]).map(r=>({map_id:r[0],firm:r[3],individual:r[4]??null,context:r[6],source:r[7],scope:"HISTORICAL_PARENT_CONTEXT",introduction:"NOT_ESTABLISHED"}));
 return {roles,parentRoles,advisers,public_channels:channels.filter(r=>parent&&norm(r.parent)===parent),access:"NOT_ESTABLISHED",decision_grade:false};
}
export {pathways};
