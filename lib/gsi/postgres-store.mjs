// Server-side adapter for a trusted PostgreSQL pool; no connection is opened here.
function postgresStore(pool){
 const account=r=>r?{id:r.id,orgId:r.org_id,role:r.role,active:r.active,membership:r.membership,expiresAt:r.expires_at?.toISOString?.()??r.expires_at}:null;
 const one=async(q,p)=>(await pool.query(q,p)).rows[0];
 const audit=async(db,r)=>db.query("INSERT INTO gsi_private.audit_events(at,actor_id,org_id,action,allowed,resource_id) VALUES($1,$2,$3,$4,$5,$6)",[r.at,r.actorId,r.orgId,r.action,r.allowed,r.resourceId]);
 return {
 findIdentity:async(i,s)=>account(await one("SELECT * FROM gsi_private.accounts WHERE issuer=$1 AND subject=$2",[i,s])),
 findAccount:async(id)=>account(await one("SELECT * FROM gsi_private.accounts WHERE id=$1",[id])),
 insertSession:async(s)=>pool.query("INSERT INTO gsi_private.sessions(hash,account_id,expires_at) VALUES($1,$2,$3)",[s.hash,s.accountId,new Date(s.expiresAt)]),
 findSession:async(h)=>{const r=await one("SELECT * FROM gsi_private.sessions WHERE hash=$1",[h]);return r?{accountId:r.account_id,expiresAt:new Date(r.expires_at).getTime(),revoked:r.revoked}:null},
 revokeSession:async(h)=>pool.query("UPDATE gsi_private.sessions SET revoked=true WHERE hash=$1",[h]),
 findApproved:async(org,id)=>{const r=await one("SELECT id,org_id,title,approved_summary,as_of,release,internal FROM gsi_private.approved_intelligence WHERE org_id=$1 AND id=$2 AND release='APPROVED' AND internal=false",[org,id]);return r?{id:r.id,orgId:r.org_id,title:r.title,approvedSummary:r.approved_summary,asOf:r.as_of,release:r.release,internal:r.internal}:null},
 insertAudit:r=>audit(pool,r),
 transaction:async(fn)=>{const db=await pool.connect();try{await db.query("BEGIN");const result=await fn({insertAssessment:r=>db.query("INSERT INTO gsi_private.assessments(id,org_id,created_by,thesis,created_at,status) VALUES($1,$2,$3,$4,$5,$6)",[r.id,r.orgId,r.createdBy,r.thesis,r.createdAt,r.status]),insertAudit:r=>audit(db,r)});await db.query("COMMIT");return result}catch(e){await db.query("ROLLBACK");throw e}finally{db.release()}}
 }
}
export {postgresStore};
