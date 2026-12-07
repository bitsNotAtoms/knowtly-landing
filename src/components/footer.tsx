import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <Link className="wordmark" href="/" aria-label="Knowtly home"><span className="brand-mark" aria-hidden="true">K</span><span>Knowtly</span></Link>
          <p className="footer-statement">Agentic reputation management for local businesses. <span>AI agents that do the work, not just alert you.</span></p>
          <a href="mailto:support@knowtly.app">support@knowtly.app</a>
        </div>
        <div className="footer-links" aria-label="Footer navigation">
          <Link href="/pricing">Pricing</Link>
          <Link href="/tools">Free tools</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/data-deletion">Data deletion</Link>
        </div>
        <p className="footer-note">Built for busy owners, not SaaS insiders.</p>
      </div>
    </footer>
  );
}
