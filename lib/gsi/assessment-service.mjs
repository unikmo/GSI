import {randomUUID} from "node:crypto";
import {authorize,audit} from "./access-policy.mjs";
function assessments(store,clock=Date.now){
 async function submit(actor,input){if(!authorize(actor,"assessment:submit",{},clock()))throw Error("Forbidden");if(!input||typeof input.thesis!=="string"||!input.thesis.trim()||input.thesis.length>4000)throw Error("Invalid thesis");const record={id:randomUUID(),orgId:actor.orgId,createdBy:actor.id,thesis:input.thesis.trim(),createdAt:new Date(clock()).toISOString(),status:"PRIVATE_PENDING_REVIEW"};await store.transaction(async tx=>{await tx.insertAssessment(record);await tx.insertAudit(audit(actor,"assessment:submit",true,record.id))});return {id:record.id,status:record.status}}
 async function approved(actor,id){if(!actor?.orgId||typeof id!=="string")return null;const r=await store.findApproved(actor.orgId,id);if(!r||!authorize(actor,"approved:read",{orgId:r.orgId,release:r.release,internal:r.internal},clock()))return null;await store.insertAudit(audit(actor,"approved:read",true,id));return {id:r.id,title:r.title,summary:r.approvedSummary,asOf:r.asOf,classification:"HISTORICAL_INTELLIGENCE"}}
 return {submit,approved}
}
export {assessments};
