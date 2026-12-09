import "server-only";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {loadSnapshot,summary} from "./snapshot-core.mjs";
import {corrected} from "../../database/wp09re/corrected_match.mjs";
function internalSnapshot(){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")throw Error("Internal preview disabled");return loadSnapshot(p=>readFileSync(resolve(process.cwd(),p),"utf8"))}
export function internalSummary(){return summary(internalSnapshot())}
export function internalMatch(client){return corrected(client,internalSnapshot())}
