import "server-only";
import {readFileSync,readdirSync} from "node:fs";
import {resolve} from "node:path";
import {feed} from "./monitor-core.mjs";
export function internalFeed(){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")throw Error("Internal preview disabled");const root=resolve(process.cwd(),"database/wp09rc"),history=JSON.parse(readFileSync(resolve(root,"signal_history.json"),"utf8"));let files=[];try{files=readdirSync(resolve(root,"signals"),{withFileTypes:true}).filter(x=>x.isFile()&&x.name.endsWith(".json")).map(x=>x.name).sort()}catch(e){if(e.code!=="ENOENT")throw e}const staged=files.flatMap(name=>{const x=JSON.parse(readFileSync(resolve(root,"signals",name),"utf8"));return Array.isArray(x)?x:Array.isArray(x.signals)?x.signals:[x]});return {...feed(history,staged),files:files.length}}
