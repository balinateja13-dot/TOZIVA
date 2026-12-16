import { useEffect } from "react";
import { site } from "../data/site";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

export function Seo({ title, description, path, type = "website" }: SeoProps) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = "en";

    const setMeta = (attribute: string, key: string, content: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", site.name);

    const baseUrl = import.meta.env.VITE_PUBLIC_SITE_URL?.replace(/\/+$/, "");
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (baseUrl) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = `${baseUrl}${path}`;
    } else {
      canonical?.remove();
    }
  }, [description, path, title, type]);

  return null;
}
