"use client";
import Image from "next/image";
import {useRef,useState,useSyncExternalStore} from "react";
import type {CaseImage} from "@/lib/case-types";
import {Locale,localeIndex} from "@/lib/consultancy";

const subscribe=()=>()=>{};
export function CaseGallery({images,locale,title}:{images:CaseImage[];locale:Locale;title:string}){
 const ready=useSyncExternalStore(subscribe,()=>true,()=>false);
 const [selected,setSelected]=useState(0),dialog=useRef<HTMLDialogElement>(null),i=localeIndex(locale);
 const image=images[selected];if(!image)return null;
 return <section className="yy-product-gallery" aria-label={title}><div className="yy-gallery-controls">{images.map((item,index)=><button disabled={!ready} key={item.id} type="button" className="yy-button yy-button-secondary" aria-pressed={index===selected} onClick={()=>setSelected(index)}>{item.label[locale]}</button>)}</div><figure><button disabled={!ready} type="button" className="yy-gallery-image" aria-label={["Enlarge screenshot","Agrandir la capture","تكبير لقطة الشاشة"][i]} onClick={()=>dialog.current?.showModal()}><Image unoptimized={image.width===390} src={image.src} alt={image.alt[locale]} width={image.width} height={image.height} sizes="(max-width:760px) 94vw, 1100px"/></button><figcaption>{image.caption[locale]}</figcaption></figure><dialog className="yy-gallery-dialog" ref={dialog} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}}><button type="button" className="yy-button" autoFocus onClick={()=>dialog.current?.close()}>{["Close","Fermer","إغلاق"][i]}</button><Image unoptimized={image.width===390} src={image.src} alt={image.alt[locale]} width={image.width} height={image.height} sizes="96vw"/><p>{image.caption[locale]}</p></dialog></section>;
}
