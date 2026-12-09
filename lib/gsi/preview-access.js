import "server-only";
import {timingSafeEqual} from "node:crypto";
import {headers} from "next/headers";
export async function previewAllowed(){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")return false;const secret=process.env.GSI_PREVIEW_TOKEN;if(!secret||secret.length<32)return false;const h=await headers();const value=h.get("authorization")??"";const a=Buffer.from(value),b=Buffer.from("Bearer "+secret);return a.length===b.length&&timingSafeEqual(a,b)}
