import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("logistics", "en");

export default function Page() {
  return <LandingPage lang="en" page="logistics" />;
}
