import {notFound} from "next/navigation";
import {CaseStudy,caseMetadata} from "@/components/consultancy/CaseStudy";
import {getCommercialCases,reviewedCaseSlugs} from "@/lib/commercial-cases";
import {getProject} from "@/lib/api";
import {ProjectCaseStudy} from "@/components/consultancy/ProjectCaseStudy";
import {canonicalProjectSlug} from "@/lib/project-content";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return reviewedCaseSlugs().map(slug=>({slug}));}
export async function generateMetadata({params}:Props){return caseMetadata((await params).slug,"en");}
export default async function Page({params}:Props){const {slug}=await params;const project=(await getCommercialCases()).find(p=>p.slug===slug);if(project)return <CaseStudy project={project}/>;if(reviewedCaseSlugs().includes(slug))notFound();const legacy=await getProject(canonicalProjectSlug(slug));if(!legacy)notFound();return <ProjectCaseStudy project={legacy}/>;}
