import Image from "next/image";
import { Locale, localeIndex } from "@/lib/consultancy";
export function ProjectVisual({slug,locale}:{slug:string;locale:Locale}) {
 const i=localeIndex(locale);
 if(slug==="erplus") return <><div className="yy-real-project-image"><Image src="/images/projects/erplus-public-website.png" alt={["ERPlus public product website, captured December 2026","Site produit public ERPlus, capture de décembre 2026","موقع منتج ERPlus العام، لقطة ديسمبر 2026"][i]} fill sizes="(max-width:760px) 90vw, 33vw"/></div><span className="yy-diagram-note">{["Actual public product website · erplus.ma","Site produit public · erplus.ma","موقع المنتج العام · erplus.ma"][i]}</span></>;
 return <><div className="yy-project-diagram" aria-hidden="true"><span className="yy-diagram-sidebar"><i/><i/><i/><i/></span><div><div className="yy-diagram-title"/><div className="yy-diagram-stats"><i/><i/><i/></div><div className="yy-diagram-chart"><i/><i/><i/><i/><i/><i/><i/></div><div className="yy-diagram-lines"><i/><i/><i/></div></div></div><span className="yy-diagram-note">{["Illustrative interface schematic","Schéma d’interface illustratif","رسم توضيحي للواجهة"][i]}</span></>;
}
