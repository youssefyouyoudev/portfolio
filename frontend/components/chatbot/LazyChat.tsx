"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
const Assistant=dynamic(()=>import("./ChatWidget").then(m=>m.ChatWidget),{ssr:false});
export function LazyChat(){
 const [requested,setRequested]=useState(false);const path=usePathname();
 const [productVisible,setProductVisible]=useState(false);
 useEffect(()=>{
  const section=document.querySelector('.flagship:has(.erplus-showcase)');
  if(!section||!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(([entry])=>setProductVisible(entry.isIntersecting),{rootMargin:'72px 0px'});
  observer.observe(section);
  return ()=>{observer.disconnect();setProductVisible(false)};
 },[path]);
 if(path.startsWith("/admin"))return null;
 if(requested)return <Assistant initialOpen/>;
 if(productVisible)return null;
 return <button className="yy-chat-launcher" aria-label={path.startsWith("/ar")?"افتح المساعد":path.startsWith("/fr")?"Ouvrir l’assistant":"Open AI assistant"} onClick={()=>setRequested(true)}><MessageCircle size={22}/></button>;
}
