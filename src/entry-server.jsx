import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { getPageSeo } from "./data/seo.js";
import { projects } from "./data/projects.js";

export function render(url) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  const seo = getPageSeo(url);
  const extraJsonLd =
    seo.path === "/projects"
      ? {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: seo.title,
          url: seo.canonicalUrl,
          description: seo.description,
          author: {
            "@type": "Person",
            name: "Muhammad Irfan",
            url: "https://lowdevco.vercel.app/",
          },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: projects.length,
            itemListElement: projects.map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: p.title,
              description: p.description,
              ...(p.link || p.github ? { url: p.link || p.github } : {}),
            })),
          },
        }
      : null;

  return { html, seo, extraJsonLd };
}
