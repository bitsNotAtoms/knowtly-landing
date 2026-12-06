import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Geist_Mono } from "next/font/google";
import "@/ui/tokens.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WaitlistDialog } from "@/components/waitlist-dialog";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, metadataBase, siteConfig, sitePositioning } from "@/lib/site";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
// Labels only; not preloaded so it doesn't compete with the heading font on first paint.
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  metadataBase,
  title: { default: sitePositioning.title, template: "%s | Knowtly" },
  description: sitePositioning.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${geistMono.variable}`}><body><a className="skip-link" href="#main-content">Skip to content</a><JsonLd value={{ "@context": "https://schema.org", "@type": "Organization", name: "Knowtly", url: absoluteUrl("/"), email: "contact@knowtly.app", description: sitePositioning.description }} /><Header /><main id="main-content">{children}</main><Footer />{!siteConfig.signupEnabled ? <WaitlistDialog /> : null}</body></html>;
}
