import { HomePage } from "@/components/home-page";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";
import { sitePositioning } from "@/lib/site";

export const metadata = pageMetadata(home.title, sitePositioning.description, "/", { absoluteTitle: sitePositioning.title });

export default function Home() {
  return <HomePage currency="USD" />;
}
