import {notFound,permanentRedirect} from "next/navigation";
import {CaseStudy,caseMetadata} from "@/components/consultancy/CaseStudy";
import {getCommercialCases,reviewedCaseSlugs} from "@/lib/commercial-cases";
import {getProject} from "@/lib/api";
import {ProjectCaseStudy} from "@/components/consultancy/ProjectCaseStudy";
import {canonicalProjectSlug} from "@/lib/project-content";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return reviewedCaseSlugs().map(slug=>({slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const canonical=canonicalProjectSlug(slug);if(reviewedCaseSlugs().includes(canonical))return caseMetadata(canonical,"en");const project=await getProject(canonical);if(!project)return {title:"Project case study",robots:{index:false}};return {title:`${project.title} Case Study | YoussefYouyou`,description:project.businessProblem,alternates:{canonical:`/projects/${project.slug}`},openGraph:{type:"article" as const,images:[{url:"/opengraph-image",width:1200,height:630,alt:"YoussefYouyou software consultancy"}]}};}
export default async function Page({params}:Props){const {slug}=await params;const canonical=canonicalProjectSlug(slug);if(canonical!==slug&&reviewedCaseSlugs().includes(canonical))permanentRedirect(`/projects/${canonical}`);const project=(await getCommercialCases()).find(p=>p.slug===slug);if(project)return <CaseStudy project={project}/>;if(reviewedCaseSlugs().includes(slug))notFound();const legacy=await getProject(canonical);if(!legacy)notFound();return <ProjectCaseStudy project={legacy}/>;}
