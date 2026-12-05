"use client";
import Link from "next/link";
import {useMarket} from "./Market";
import {Locale} from "@/lib/consultancy";
import {inquiryPath} from "@/lib/inquiry-types";
export function PackageInquiryLink({locale,service,id,label}:{locale:Locale;service:string;id:string;label:string}){
 const [currency]=useMarket();return <Link className="yy-text-link" href={`${inquiryPath(locale,service,currency)}&package=${id}`}>{label} ↗</Link>;
}
