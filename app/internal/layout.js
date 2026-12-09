import {notFound} from "next/navigation";
import {previewAllowed} from "../../lib/gsi/preview-access";
export const dynamic="force-dynamic";
export default async function InternalLayout({children}){if(!await previewAllowed())notFound();return <>{children}</>}
