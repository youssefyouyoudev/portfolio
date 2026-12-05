import contact from "@/content/professional-contact.json";
export const professionalContact=contact;
export const officialSameAs=contact.profiles.map(profile=>profile.url);
export function whatsappUrl(locale:"en"|"fr"|"ar"){
 return contact.whatsapp.enabled?`${contact.whatsapp.url}?text=${encodeURIComponent(contact.whatsapp.messages[locale])}`:null;
}
