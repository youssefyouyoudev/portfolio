import {ProfessionalProfile,profileMetadata} from "@/components/consultancy/ProfessionalProfile";
export const metadata=profileMetadata("fr",true);
export default function Page(){return <ProfessionalProfile locale="fr" download/>;}
