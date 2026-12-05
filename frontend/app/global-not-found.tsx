import type {Metadata} from "next";
import {RootDocument} from "@/components/seo/RootDocument";
import NotFound from "./(en)/not-found";
import {siteUrl} from "@/lib/site";
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:"Page not found | YoussefYouyou",robots:{index:false,follow:true}};
export default function GlobalNotFound(){return <RootDocument locale="en" enhancements={false}><NotFound/></RootDocument>;}
