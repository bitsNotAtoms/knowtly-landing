"use client";

import { useEffect, useRef, useState } from "react";
import { LeadForm } from "./lead-form";
import type { Niche } from "@/content/types";

export function WaitlistDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [niche, setNiche] = useState<Niche>("auto-repair");
  useEffect(() => {
    const open = (event: Event) => {
      const detail = (event as CustomEvent<{ niche?: Niche }>).detail;
      setNiche(detail?.niche ?? "auto-repair");
      ref.current?.showModal();
    };
    window.addEventListener("knowtly:open-waitlist", open);
    return () => window.removeEventListener("knowtly:open-waitlist", open);
  }, []);
  return <dialog ref={ref} className="waitlist-dialog" aria-labelledby="waitlist-title"><div className="dialog-content"><button type="button" className="dialog-close" aria-label="Close" onClick={() => ref.current?.close()}>Close</button><p className="eyebrow">Early access</p><h2 id="waitlist-title">Tell us about your business.</h2><p>We will keep you updated as Knowtly opens early access.</p><LeadForm key={niche} type="waitlist" defaultNiche={niche} compact /></div></dialog>;
}
