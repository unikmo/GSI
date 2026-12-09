import "server-only";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {parseCSV} from "./snapshot-core.mjs";
import {explore,detail} from "./explorer-core.mjs";
import {sectors} from "../../database/wp09re/compatibility.mjs";
function records(){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")throw Error("Internal preview disabled");return parseCSV(readFileSync(resolve(process.cwd(),"database/GSI_Global_Research_Master_v9.8_WORKING.csv"),"utf8"))}
export function searchInvestments(q){return explore(records(),q,sectors)}
export function investmentDetail(id){return detail(records(),id)}
