import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("restaurants", "no");

export default function Page() {
  return <LandingPage lang="no" page="restaurants" />;
}
