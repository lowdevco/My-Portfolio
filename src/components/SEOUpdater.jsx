import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPageSeo } from "@/data/seo";

const TAGS = {
  description: 'meta[name="description"]',
  robots: 'meta[name="robots"]',
  ogTitle: 'meta[property="og:title"]',
  ogDescription: 'meta[property="og:description"]',
  ogUrl: 'meta[property="og:url"]',
  twTitle: 'meta[property="twitter:title"]',
  twDescription: 'meta[property="twitter:description"]',
  twUrl: 'meta[property="twitter:url"]',
};

function SEOUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getPageSeo(pathname);
    document.title = seo.title;

    for (const [key, sel] of Object.entries(TAGS)) {
      document.querySelector(sel)?.setAttribute("content", seo[key]);
    }

    let canonical = document.querySelector("link[rel='canonical']");
    if (seo.canonicalUrl) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", seo.canonicalUrl);
    } else if (canonical) {
      canonical.remove();
    }
  }, [pathname]);

  return null;
}

export default SEOUpdater;
