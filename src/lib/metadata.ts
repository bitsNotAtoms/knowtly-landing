import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "./site";

export function pageMetadata(title: string, description: string, path: string, options?: { absoluteTitle?: string }): Metadata {
  const canonical = absoluteUrl(path);
  const ogImage = absoluteUrl(`/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`);
  const resolvedTitle = options?.absoluteTitle ?? `${title} | ${siteConfig.name}`;
  return {
    // Absolute so the layout's "%s | Knowtly" template doesn't add the suffix a second time.
    title: { absolute: resolvedTitle },
    description,
    alternates: { canonical },
    robots: siteConfig.isPreview ? { index: false, follow: false } : undefined,
    openGraph: { title: resolvedTitle, description, url: canonical, siteName: siteConfig.name, type: "website", images: [{ url: ogImage, width: 1200, height: 630, alt: resolvedTitle }] },
    twitter: { card: "summary_large_image", title: resolvedTitle, description, images: [ogImage] },
  };
}

export function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
