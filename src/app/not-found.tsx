import Link from "next/link";

export default function NotFound() {
  return <section className="page-hero shell"><p className="eyebrow">Not found</p><h1>That page is not available.</h1><p>The page may not be published yet.</p><Link className="button button-primary" href="/">Go home</Link></section>;
}
