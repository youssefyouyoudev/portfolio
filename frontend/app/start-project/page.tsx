import {inquiryTypes} from "@/lib/inquiry-types";
import { CommercePage, commerceMetadata } from "@/components/consultancy/Pages";
export const metadata=commerceMetadata("start-project","en");
export default async function Page({searchParams}:{searchParams:Promise<{service?:string}>}){const {service=""}=await searchParams; return <CommercePage path="start-project" service={inquiryTypes.includes(service)?service:""}/>;}
