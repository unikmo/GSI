import {notFound} from "next/navigation";
import {getPerson} from "../../../../lib/gsi/people-explorer";
export const dynamic="force-dynamic";
export default async function Person({params}){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")notFound();const {id}=await params,p=getPerson(id);if(!p)notFound();return <main><a href="/internal/people">People explorer</a><h1>{p.name}</h1><p>{p.id} — {p.identity}</p><p>Authority and access not established.</p>{p.roles.map((r,i)=><section key={i}><h2>{r.institution}</h2><p>{r.role}</p><p>{r.temporal||"Unknown"}</p><p>Recorded source: {r.source||"Unknown"}</p></section>)}</main>}
