import { HomePage } from "@/components/HomePage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("home", "no");

export default function Page() {
  return <HomePage lang="no" />;
}
