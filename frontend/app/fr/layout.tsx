import {RootDocument, documentMetadata} from "@/components/seo/RootDocument";
export const metadata = documentMetadata;
export default function Layout({children}:{children:React.ReactNode}) { return <RootDocument locale="fr">{children}</RootDocument>; }
