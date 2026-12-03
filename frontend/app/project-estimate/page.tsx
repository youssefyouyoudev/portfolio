import { Frame } from "@/components/consultancy/Frame";
import { Estimator } from "@/components/consultancy/Estimator";
import { getPriceBooks } from "@/lib/price-books";
export const metadata={title:"Plan your project estimate | YoussefYouyou",alternates:{canonical:"/project-estimate",languages:{en:"/project-estimate",fr:"/fr/project-estimate",ar:"/ar/project-estimate"}}};
export default async function Page(){return <Frame><div className="yy-container yy-content"><header className="yy-page-header"><p className="yy-eyebrow">Project scope</p><h1>Find the right starting point.</h1><p>Build a scope for discussion. Estimates are indicative and never binding quotations.</p></header><Estimator books={await getPriceBooks()}/></div></Frame>;}
