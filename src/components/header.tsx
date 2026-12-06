import Link from "next/link";
import { HeaderCta } from "./header-cta";
import { industries } from "@/content/industries";
import { siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Primary navigation">
        <Link className="wordmark" href="/" aria-label="Knowtly home"><span className="brand-mark" aria-hidden="true">K</span><span>Knowtly</span></Link>
        <div className="nav-links">
          <Link href="/#features">Features</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/tools">Free audit</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
        </div>
        <details className="mobile-menu">
          <summary>Menu</summary>
          <div><Link href="/#features">Features</Link><Link href="/industries">Industries</Link><Link href="/tools">Free audit</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link></div>
        </details>
        <div className="nav-actions">
          {siteConfig.signupEnabled ? <a className="text-link" href={`${siteConfig.appUrl}/login`}>Log in</a> : null}
          <HeaderCta signupEnabled={siteConfig.signupEnabled} hiddenOn={industries.filter((industry) => industry.cta === "contact").map((industry) => `/industries/${industry.slug}`)} />
        </div>
      </nav>
    </header>
  );
}
