import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ErplusCaseStudy } from "@/components/consultancy/ErplusCaseStudy";
import { TelenadorCaseStudy } from "@/components/consultancy/TelenadorCaseStudy";
import { ProjectCaseStudy } from "@/components/consultancy/ProjectCaseStudy";
import { getProject } from "@/lib/api";
import { projects as fallbackProjects } from "@/lib/data";
import { canonicalProjectSlug, getDisplayProjects } from "@/lib/project-content";
type ProjectPageProps={params:Promise<{slug:string}>};
export function generateStaticParams(){return [...getDisplayProjects(fallbackProjects).map(p=>({slug:p.slug})),{slug:"telenador"},{slug:"ecommerce-client-portal-systems"}];}
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  if(slug === "telenador") return {title:"TeleNador Editorial Platform Case Study | YoussefYouyou",description:"An Arabic-first Laravel editorial prototype, with authentic isolated demo captures and evidence boundaries.",alternates:{canonical:"/projects/telenador",languages:{en:"/projects/telenador",fr:"/fr/projects/telenador",ar:"/ar/projects/telenador"}},openGraph:{images:[{url:"/images/projects/telenador/home.webp",width:1440,height:900,alt:"Actual isolated TeleNador demo"}]}};
  if(slug === "erplus") return {title:"ERPlus ERP Case Study | YoussefYouyou",description:"Laravel API, React workspace and Next.js marketing: company-scoped HR, inventory, finance and collaboration with actual fictional-data product captures.",alternates:{canonical:"/projects/erplus",languages:{en:"/projects/erplus",fr:"/fr/projects/erplus",ar:"/ar/projects/erplus"}},openGraph:{images:[{url:"/images/projects/erplus/dashboard-light.webp",width:2880,height:1800,alt:"Actual ERPlus interface with fictional demonstration records"}]}};
  const project = await getProject(canonicalProjectSlug(slug));
  if(!project)return {title:"Project case study",robots:{index:false}};
  return {title:project.title+" Case Study | YoussefYouyou",description:project.businessProblem,alternates:{canonical:"/projects/"+project.slug},openGraph:{type:"article",images:[{url:"/opengraph-image",width:1200,height:630,alt:"YoussefYouyou software consultancy"}]}};
}

export default async function Page({params}:ProjectPageProps){const {slug}=await params;if(slug==="erplus")return <ErplusCaseStudy/>;if(slug==="telenador")return <TelenadorCaseStudy/>;const project=await getProject(canonicalProjectSlug(slug));if(!project)notFound();return <ProjectCaseStudy project={project}/>;}
