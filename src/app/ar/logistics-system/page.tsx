import { LandingPage } from "@/components/LandingPage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("logistics", "ar");

export default function Page() {
  return <LandingPage lang="ar" page="logistics" />;
}
