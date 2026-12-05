import {Locale,localeIndex} from "@/lib/consultancy";
import {siteUrl} from "@/lib/site";

/** Plain links: no third-party script, visitor tracking, or private query-string sharing. */
export function ShareLinks({locale,path,title}:{locale:Locale;path:string;title:string}) {
 const i=localeIndex(locale),url=new URL(path,siteUrl);url.search="";url.hash="";
 const labels=["Share this page","Partager cette page","مشاركة هذه الصفحة"];
 return <p className="yy-share-links"><span>{labels[i]}</span><a href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url.href)}`}>{["Email","E-mail","البريد الإلكتروني"][i]}</a><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url.href)}`}>{["Share on LinkedIn","Partager sur LinkedIn","المشاركة على LinkedIn"][i]}</a></p>;
}
