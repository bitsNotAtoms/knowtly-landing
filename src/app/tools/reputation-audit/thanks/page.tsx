import { pageMetadata } from "@/lib/metadata";

export const metadata = { ...pageMetadata("Audit request received", "Your Knowtly reputation audit request was received.", "/tools/reputation-audit/thanks"), robots: { index: false, follow: false } };

export default async function AuditThanksPage({ searchParams }: { searchParams: Promise<{ delayed?: string }> }) {
  const { delayed } = await searchParams;
  return <section className="page-hero shell"><p className="eyebrow">Request received</p>{delayed
    ? <><h1>We have your request.</h1><p>Your audit is taking longer than usual. The Knowtly team will email it to you as soon as it is ready, so you can close this page.</p></>
    : <><h1>Your audit is on its way.</h1><p>We are checking your reviews, Google profile and website now. The report usually arrives within a few minutes from audit@knowtly.app, so you can close this page. If you don&rsquo;t see it, check your spam folder.</p></>}</section>;
}
