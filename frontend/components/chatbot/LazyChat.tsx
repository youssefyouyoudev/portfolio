"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
const Assistant=dynamic(()=>import("./ChatWidget").then(m=>m.ChatWidget),{ssr:false});
export function LazyChat(){
 const [requested,setRequested]=useState(false);const path=usePathname();
 if(path.startsWith("/admin"))return null;
 if(requested)return <Assistant initialOpen/>;
 return <button className="yy-chat-launcher" aria-label={path.startsWith("/ar")?"افتح المساعد":path.startsWith("/fr")?"Ouvrir l’assistant":"Open AI assistant"} onClick={()=>setRequested(true)}><MessageCircle size={22}/></button>;
}
