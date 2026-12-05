import {Mail,Phone,Network,GitBranch,Camera,Music2,MessageCircle} from "lucide-react";
import {Locale,localeIndex} from "@/lib/consultancy";
import {professionalContact as contact,whatsappUrl} from "@/lib/professional-contact";
const icons={linkedin:Network,github:GitBranch,instagram:Camera,tiktok:Music2};
export function ContactChannels({locale="en",profilesOnly=false}:{locale?:Locale;profilesOnly?:boolean}){
 const i=localeIndex(locale),whatsapp=whatsappUrl(locale);
 const profileLabel=["official profile","profil officiel","الحساب الرسمي"];
 return <nav className="yy-contact-channels" aria-label={profilesOnly?["Professional profiles","Profils professionnels","الحسابات المهنية"][i]:["Contact channels","Moyens de contact","وسائل التواصل"][i]}>
 {!profilesOnly&&<><a href={`mailto:${contact.email}`} data-contact-channel="email"><Mail size={16} aria-hidden="true"/><span>{contact.email}</span></a><a href={`tel:${contact.telephone}`} data-contact-channel="telephone"><Phone size={16} aria-hidden="true"/><span dir="ltr">{contact.telephoneDisplay}</span></a></>}
 {contact.profiles.map(profile=>{const Icon=icons[profile.id as keyof typeof icons];return <a key={profile.id} href={profile.url} rel="me noopener noreferrer" data-contact-channel={profile.id} aria-label={`${profile.name} — ${contact.brand} — ${profileLabel[i]}`}><Icon size={16} aria-hidden="true"/><span>{profile.name}</span></a>;})}
 {!profilesOnly&&whatsapp&&<a href={whatsapp} rel="noopener noreferrer" data-contact-channel="whatsapp"><MessageCircle size={16} aria-hidden="true"/><span>WhatsApp</span></a>}
 </nav>;
}
