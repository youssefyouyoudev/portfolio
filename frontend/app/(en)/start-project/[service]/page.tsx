import {notFound} from "next/navigation";
import {inquiryServices} from "@/lib/inquiry-types";
import {InquiryPage,commerceMetadata} from "@/components/consultancy/InquiryPage";
export function generateStaticParams(){return inquiryServices.map(item=>({service:item.slug}));}
// Preselected forms are useful navigation states, not duplicate indexable landing pages.
export const metadata={...commerceMetadata("start-project","en"),robots:{index:false,follow:true}};
export default async function Page({params}:{params:Promise<{service:string}>}){
 const {service}=await params;const selected=inquiryServices.find(item=>item.slug===service);
 if(!selected)notFound();
 return <InquiryPage path="start-project" service={selected.type}/>;
}
