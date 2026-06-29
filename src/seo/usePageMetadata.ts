import { useEffect } from "react";
import {
  canonicalUrl,
  SITE_NAME,
  socialImageUrl,
  structuredData,
  type PublicRoute,
} from "./routes";

function setMetaAttribute(
  selector: string,
  attributes: Record<string, string>,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);

  if (!tag) {
    tag = document.createElement("meta");
    Object.entries(attributes).forEach(([name, value]) => {
      tag?.setAttribute(name, value);
    });
    document.head.appendChild(tag);
  }

  tag.content = content;
}

function setCanonical(href: string) {
  let tag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!tag) {
    tag = document.createElement("link");
    tag.rel = "canonical";
    document.head.appendChild(tag);
  }

  tag.href = href;
}

function setStructuredData() {
  let tag = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"][data-seo="structured-data"]'
  );

  if (!tag) {
    tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.dataset.seo = "structured-data";
    document.head.appendChild(tag);
  }

  tag.textContent = JSON.stringify(structuredData());
}

export function usePageMetadata(route: PublicRoute) {
  useEffect(() => {
    const url = canonicalUrl(route.path);

    document.title = route.title;
    setMetaAttribute(
      'meta[name="description"]',
      { name: "description" },
      route.description
    );
    setCanonical(url);

    setMetaAttribute('meta[property="og:title"]', { property: "og:title" }, route.title);
    setMetaAttribute(
      'meta[property="og:description"]',
      { property: "og:description" },
      route.description
    );
    setMetaAttribute('meta[property="og:url"]', { property: "og:url" }, url);
    setMetaAttribute('meta[property="og:type"]', { property: "og:type" }, "website");
    setMetaAttribute(
      'meta[property="og:site_name"]',
      { property: "og:site_name" },
      SITE_NAME
    );
    setMetaAttribute(
      'meta[property="og:image"]',
      { property: "og:image" },
      socialImageUrl()
    );
    setStructuredData();
  }, [route]);
}
