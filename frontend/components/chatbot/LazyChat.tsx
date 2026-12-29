"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
const Assistant=dynamic(()=>import("./ChatWidget").then(m=>m.ChatWidget),{ssr:false});
export function LazyChat({guideLabel}:{guideLabel?:string}={}){
 const [requested,setRequested]=useState(false);const path=usePathname();
 const trigger=useRef<HTMLButtonElement>(null);
 const dismiss=useCallback(()=>{setRequested(false);trigger.current?.focus({preventScroll:true})},[]);
 const [productVisible,setProductVisible]=useState(false);
 useEffect(()=>{
  const section=document.querySelector('.flagship:has(.erplus-showcase)');
  if(!section||!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(([entry])=>setProductVisible(entry.isIntersecting),{rootMargin:'72px 0px'});
  observer.observe(section);
  return ()=>{observer.disconnect();setProductVisible(false)};
 },[path]);
 if(guideLabel){
  return <>
   <button ref={trigger} type="button" className="yy-button yy-button-secondary" aria-haspopup="dialog" aria-expanded={requested} onClick={()=>setRequested(true)}>
    <MessageCircle size={19} aria-hidden="true"/>{guideLabel}
   </button>
   {requested&&createPortal(<Assistant initialOpen onDismiss={dismiss}/>,document.body)}
  </>;
 }
 if(path.startsWith("/admin")||/^\/(?:fr\/|ar\/)?guides\//.test(path))return null;
 if(requested)return <Assistant initialOpen/>;
 if(productVisible)return null;
 return <button className="yy-chat-launcher" aria-label={path.startsWith("/ar")?"افتح المساعد":path.startsWith("/fr")?"Ouvrir l’assistant":"Open AI assistant"} onClick={()=>setRequested(true)}><MessageCircle size={22}/></button>;
}
