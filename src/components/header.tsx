import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { HeaderCta } from "./header-cta";
import { industries } from "@/content/industries";
import { siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Primary navigation">
        <Link className="wordmark" href="/" aria-label="Knowtly home"><BrandMark /><span>Knowtly</span></Link>
        <div className="nav-links">
          <Link href="/#features">Agents</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/tools/reputation-audit">Free audit</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
        </div>
        <details className="mobile-menu">
          <summary>Menu</summary>
          <div><Link href="/#features">Agents</Link><Link href="/industries">Industries</Link><Link href="/tools/reputation-audit">Free audit</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link></div>
        </details>
        <div className="nav-actions">
          {siteConfig.signupEnabled ? <a className="text-link" href={`${siteConfig.appUrl}/login`}>Log in</a> : null}
          <HeaderCta signupEnabled={siteConfig.signupEnabled} hiddenOn={industries.filter((industry) => industry.cta === "contact").map((industry) => `/industries/${industry.slug}`)} />
        </div>
      </nav>
    </header>
  );
}
