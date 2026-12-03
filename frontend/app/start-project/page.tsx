import { CommercePage, commerceMetadata } from "@/components/consultancy/Pages";
export const metadata=commerceMetadata("start-project","en");
export default async function Page({searchParams}:{searchParams:Promise<{service?:string}>}){const {service=""}=await searchParams; return <CommercePage path="start-project" service={["B2B website","E-commerce","Internal tool","Automation","SaaS","API integration","Other"].includes(service)?service:""}/>;}
