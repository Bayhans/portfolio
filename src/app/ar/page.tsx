import { HomePage } from "@/components/HomePage";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("home", "ar");

export default function Page() {
  return <HomePage lang="ar" />;
}
