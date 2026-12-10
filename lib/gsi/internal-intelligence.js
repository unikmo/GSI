import "server-only";
import {readFileSync,readdirSync} from "node:fs";
import {resolve} from "node:path";
import {loadSnapshot,summary} from "./snapshot-core.mjs";
import {loadIntegrated,assess} from "../../database/wp17b/engine.mjs";
function internalSnapshot(){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")throw Error("Internal preview disabled");return loadSnapshot(p=>readFileSync(resolve(process.cwd(),p),"utf8"))}
export function internalSummary(){return summary(internalSnapshot())}
export function internalMatch(client){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")throw Error("Internal preview disabled");const dir="database/wp09rc/signals";const paths=readdirSync(resolve(process.cwd(),dir)).filter(p=>p.endsWith(".json")).sort().map(p=>dir+"/"+p);return assess(client,loadIntegrated(p=>readFileSync(resolve(process.cwd(),p),"utf8"),paths))}
