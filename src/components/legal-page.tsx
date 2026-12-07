import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/json-ld";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function Email() {
  return <a href="mailto:support@knowtly.app">support@knowtly.app</a>;
}

export function LegalPage({ title, path, effective, updated, intro, sections }: { title: string; path: string; effective: string; updated: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
      <article className="shell legal-page">
        <header className="page-hero">
          <p className="eyebrow">Legal</p>
          <h1>{title}</h1>
          <p>{`Effective date: ${effective}`}<br />{`Last updated: ${updated}`}</p>
          {intro}
        </header>
        <nav className="legal-toc" aria-label="On this page">
          <p>On this page</p>
          <ol>{sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
        </nav>
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2><a href={`#${section.id}`}>{section.title}</a></h2>
            {section.body}
          </section>
        ))}
      </article>
    </>
  );
}
