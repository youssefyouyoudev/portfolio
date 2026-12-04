import {inquiryTypes} from "@/lib/inquiry-types";
import { reviewedCaseSlugs } from "@/lib/commercial-cases";
import { caseMetadata } from "@/components/consultancy/CaseStudy";
import { Home } from "@/components/consultancy/Home";
import { CommercePage, commerceMetadata, commercialPaths } from "@/components/consultancy/Pages";
import { commercialServices } from "@/lib/consultancy";
type Props = { params: Promise<{path?:string[]}>; searchParams: Promise<{service?:string}> };
export function generateStaticParams() { return [...reviewedCaseSlugs().map(slug=>({path:["projects",slug]})),{path:[]},...commercialPaths.map(p=>({path:[p]})),...commercialServices.map(s=>({path:["services",s.slug]}))]; }
export async function generateMetadata({params}:Props) { const {path=[]}=await params; if(path[0]==="projects"&&path.length===2&&reviewedCaseSlugs().includes(path[1]))return caseMetadata(path[1],"fr"); if(!path.length) return {...commerceMetadata("","fr"), title:"YoussefYouyou | Conseil indépendant en logiciels et IA"}; return commerceMetadata(path.join("/"),"fr"); }
export default async function Page({params,searchParams}:Props) { const {path=[]}=await params; const {service=""}=path[0]==="start-project"?await searchParams:{}; return path.length ? <CommercePage service={inquiryTypes.includes(service)?service:""} path={path.join("/")} locale="fr"/> : <Home locale="fr"/>; }
