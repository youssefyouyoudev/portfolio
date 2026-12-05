import {PackageInquiryLink} from "./PackageInquiryLink";
import packages from "@/content/service-packages.json";
import {Locale} from "@/lib/consultancy";
export function ServicePackageScopes({locale}:{locale:Locale}){
 const t=packages.labels[locale];
 return <section className="yy-section" aria-labelledby="package-scopes"><h2 id="package-scopes">{t.title}</h2><p>{t.intro}</p>{packages.packages.map(p=>{const s=p.locales[locale];return <details className="yy-panel yy-package-scope" key={p.id}><summary>{s.name}</summary><dl>{(["deliverables","exclusions","acceptance"] as const).map(k=><div key={k}><dt>{t[k]}</dt><dd>{s[k]}</dd></div>)}<div><dt>{t.milestones}</dt><dd>{t.terms}</dd></div><div><dt>{t.support}</dt><dd>{p.id==="maintenance"?s.acceptance:t.supportText}</dd></div></dl><PackageInquiryLink locale={locale} service={p.service} id={p.id} label={t.quote}/></details>})}</section>;
}
