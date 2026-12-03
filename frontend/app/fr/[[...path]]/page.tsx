import { Home } from "@/components/consultancy/Home";
import { CommercePage, commerceMetadata, commercialPaths } from "@/components/consultancy/Pages";
import { commercialServices } from "@/lib/consultancy";
type Props = { params: Promise<{path?:string[]}>; searchParams: Promise<{service?:string}> };
export function generateStaticParams() { return [{path:[]},...commercialPaths.map(p=>({path:[p]})),...commercialServices.map(s=>({path:["services",s.slug]}))]; }
export async function generateMetadata({params}:Props) { const {path=[]}=await params; if(!path.length) return {...commerceMetadata("","fr"), title:"YoussefYouyou | Conseil indépendant en logiciels et IA"}; return commerceMetadata(path.join("/"),"fr"); }
export default async function Page({params,searchParams}:Props) { const {path=[]}=await params; const {service=""}=path[0]==="start-project"?await searchParams:{}; return path.length ? <CommercePage service={["B2B website","E-commerce","Internal tool","Automation","SaaS","API integration","Other"].includes(service)?service:""} path={path.join("/")} locale="fr"/> : <Home locale="fr"/>; }
