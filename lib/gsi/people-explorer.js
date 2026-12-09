import "server-only";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {loadSnapshot} from "./snapshot-core.mjs";
import {peopleSearch,personDetail,relationships} from "./people-core.mjs";
function db(){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")throw Error("Internal preview disabled");return loadSnapshot(p=>readFileSync(resolve(process.cwd(),p),"utf8"))}
export const searchPeople=q=>peopleSearch(db(),q);
export const getPerson=id=>personDetail(db(),id);
export const searchRelationships=q=>relationships(db(),q);
