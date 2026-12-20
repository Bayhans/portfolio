import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("restaurants", "ar");

export default function Page() {
  return <LandingPage lang="ar" page="restaurants" />;
}
