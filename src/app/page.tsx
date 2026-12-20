import { HomePage } from "@/components/HomePage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("home", "en");

export default function Page() {
  return <HomePage lang="en" />;
}
