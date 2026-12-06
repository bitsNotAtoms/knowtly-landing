import type { Faq as FaqItem } from "@/content/types";

export function Faq({ items }: { items: FaqItem[] }) {
  return <div className="faq-list">{items.map((item) => <details key={item.question} className="faq-item"><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}
