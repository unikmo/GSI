import {createHash,randomBytes} from "node:crypto";
import {authorize} from "./access-policy.mjs";
const digest=t=>createHash("sha256").update(t).digest("hex");
const valid=t=>typeof t==="string"&&/^[a-f0-9]{64}$/.test(t);
function accounts(store,clock=Date.now){
 async function issue(identity){if(!identity?.verified||!identity.subject||!identity.issuer)throw Error("Verified identity required");const actor=await store.findIdentity(identity.issuer,identity.subject);if(!actor?.active||!actor.id||!actor.orgId)throw Error("Account unavailable");const token=randomBytes(32).toString("hex");await store.insertSession({hash:digest(token),accountId:actor.id,expiresAt:clock()+3600000});return token}
 async function actor(token){if(!valid(token))return null;const session=await store.findSession(digest(token));if(!session||session.revoked||!Number.isFinite(session.expiresAt)||session.expiresAt<=clock())return null;const a=await store.findAccount(session.accountId);return a?.active?{...a,authenticated:true}:null}
 async function permit(token,permission,resource){return authorize(await actor(token),permission,resource,clock())}
 async function revoke(token){if(valid(token))await store.revokeSession(digest(token))}
 return {issue,actor,permit,revoke}
}
export {accounts};
