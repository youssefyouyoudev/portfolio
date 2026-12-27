import createSocialImage from "@/components/seo/SocialImage";

// Keep the established public image URL stable across localized route groups.
export const dynamic = "force-static";
export function GET() {
  return createSocialImage();
}
