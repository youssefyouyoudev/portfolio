import Image from "next/image";
import { Locale, localeIndex } from "@/lib/consultancy";
export function ProjectVisual({slug,locale}:{slug:string;locale:Locale}) {
 const i=localeIndex(locale);
 if(slug==="telenador") return <><div className="yy-real-project-image"><Image src="/images/projects/telenador/home.webp" alt={["Actual TeleNador demo interface","Interface de démonstration TeleNador réelle","واجهة TeleNador التجريبية الفعلية"][i]} fill sizes="(max-width:760px) 90vw, 33vw"/></div><span className="yy-diagram-note">{["Actual local prototype · demo content","Prototype local réel · contenu de démonstration","نموذج محلي فعلي · محتوى تجريبي"][i]}</span></>;
 if(slug==="erplus") return <><div className="yy-real-project-image"><Image src="/images/projects/erplus/dashboard-light.webp" alt={["Actual ERPlus interface with fictional demo data, captured November 2026","Interface ERPlus réelle, données fictives, novembre 2026","واجهة ERPlus الفعلية ببيانات خيالية، نوفمبر 2026"][i]} fill sizes="(max-width:760px) 90vw, 33vw"/></div><span className="yy-diagram-note">{["Actual product interface · fictional demo records","Interface réelle · données fictives","واجهة المنتج الفعلية · بيانات خيالية"][i]}</span></>;
 return <div className="yy-library-wordmark" style={{position:"absolute",inset:"50px 18px 22px",minHeight:0}}><span>{["Private operations workspace","Espace opérationnel privé","مساحة عمليات خاصة"][i]}</span>Youssef Control<span>{["Infrastructure details remain private","Les détails d’infrastructure restent privés","تفاصيل البنية التحتية خاصة"][i]}</span></div>;
}
