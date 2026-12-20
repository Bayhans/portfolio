import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("logistics", "no");

export default function Page() {
  return <LandingPage lang="no" page="logistics" />;
}
