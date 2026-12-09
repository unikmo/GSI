import {notFound} from "next/navigation";
import {internalSummary} from "../../lib/gsi/internal-intelligence";
export const dynamic="force-dynamic";
export default function Internal(){if(process.env.NODE_ENV==="production"||process.env.GSI_INTERNAL_PREVIEW!=="1")notFound();const s=internalSummary();return <main><h1>Gulf Sovereign Intelligence — internal preview</h1><p>Unreviewed research. Not approved for distribution.</p><dl>{Object.entries(s).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></main>}
