import Link from "next/link";
import { Frame, ProjectCTA } from "./Frame";
import { PortfolioProject } from "@/lib/project-content";

export function ProjectCaseStudy({project:p}:{project:PortfolioProject}) {
 const sections=[["Business problem",p.businessProblem],["Solution",p.solution],["My contribution",p.myRole],["Architecture",p.architecture],["Results and limits",p.results],["Engineering lesson",p.learned]];
 return <Frame locale="en"><article className="yy-container yy-case-study"><header className="yy-page-header"><Link className="yy-text-link" href="/projects">All case studies</Link><p className="yy-eyebrow">{p.categoryGroup} · {p.status}</p><h1>{p.title}</h1><p>{p.shortDescription}</p><p>{p.stack.join(" · ")}</p></header><div className="yy-two-columns">{sections.map(([title,body])=><section className="yy-panel" key={title}><h2>{title}</h2><p>{body}</p></section>)}</div><section className="yy-section"><h2>Implementation scope</h2><ul className="yy-list">{p.whatIBuilt.map(item=><li key={item}>{item}</li>)}</ul><p>Operational outcomes and private systems are described within their documented scope. No customer adoption or quantified business improvement is claimed. Private infrastructure and customer records are excluded from public media.</p><h3>Next validation priorities</h3><ul className="yy-list">{p.nextImprovements.map(item=><li key={item}>{item}</li>)}</ul><Link className="yy-text-link" href="/services/custom-software-development">Discuss a similar business workflow</Link></section></article><ProjectCTA locale="en"/></Frame>;
}
