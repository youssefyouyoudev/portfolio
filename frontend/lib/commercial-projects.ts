import { getProjects } from "./api";
import { projects as fallback } from "./data";
import { getDisplayProjects } from "./project-content";
export async function getCommercialProjects() {
 const remote=await getProjects();
 return getDisplayProjects([...remote,...fallback.filter(p=>!remote.some(item=>item.slug===p.slug))]);
}
