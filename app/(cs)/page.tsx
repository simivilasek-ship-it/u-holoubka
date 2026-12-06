import { HomeView } from "@/components/HomeView";
import { buildSiteMetadata } from "@/lib/site";

export const metadata = buildSiteMetadata("cs");

export default function Page() {
  return <HomeView locale="cs" />;
}
