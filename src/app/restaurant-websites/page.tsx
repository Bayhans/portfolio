import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("restaurants", "en");

export default function Page() {
  return <LandingPage lang="en" page="restaurants" />;
}
