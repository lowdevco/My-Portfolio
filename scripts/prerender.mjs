import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const ROUTES = [
  { url: "/", out: "index.html" },
  { url: "/projects", out: "projects.html" },
  { url: "/terminal", out: "terminal.html" },
  { url: "/404", out: "404.html" },
];

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceMetaContent(html, attrName, attrValue, nextContent) {
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrName}=["']${attrValue}["'][^>]*\\bcontent=)(["'])[^"']*\\2`,
    "i",
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing <meta ${attrName}="${attrValue}"> in dist/index.html`);
  }
  return html.replace(pattern, `$1"${escapeAttr(nextContent)}"`);
}

function applySeo(template, seo, extraJsonLd) {
  let out = template;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(seo.title)}</title>`);
  out = replaceMetaContent(out, "name", "description", seo.description);
  out = replaceMetaContent(out, "name", "robots", seo.robots);
  out = replaceMetaContent(out, "property", "og:title", seo.ogTitle);
  out = replaceMetaContent(out, "property", "og:description", seo.ogDescription);
  out = replaceMetaContent(out, "property", "og:url", seo.ogUrl);
  out = replaceMetaContent(out, "property", "twitter:title", seo.twTitle);
  out = replaceMetaContent(out, "property", "twitter:description", seo.twDescription);
  out = replaceMetaContent(out, "property", "twitter:url", seo.twUrl);

  const canonicalPattern = /\s*<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/i;
  if (seo.canonicalUrl) {
    const tag = `\n    <link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`;
    if (canonicalPattern.test(out)) {
      out = out.replace(canonicalPattern, tag);
    } else {
      out = out.replace("</head>", `${tag}\n  </head>`);
    }
  } else {
    out = out.replace(canonicalPattern, "");
  }

  if (extraJsonLd) {
    const safeJson = JSON.stringify(extraJsonLd).replaceAll("<", "\\u003c");
    out = out.replace(
      "</head>",
      `    <script type="application/ld+json">${safeJson}</script>\n  </head>`,
    );
  }

  return out;
}

async function prerender() {
  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> mount point in dist/index.html');
  }

  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render } = await import(ssrEntryUrl);

  try {
    for (const route of ROUTES) {
      const { html: appHtml, seo, extraJsonLd } = render(route.url);
      const withHead = applySeo(template, seo, extraJsonLd);
      const finalHtml = withHead.replace(
        '<div id="root"></div>',
        `<div id="root" data-prerendered="${escapeAttr(route.url)}">${appHtml}</div>`,
      );
      const outPath = path.join(distDir, route.out);
      fs.writeFileSync(outPath, finalHtml, "utf-8");
      console.log(`[prerender] ${route.url} -> dist/${route.out} (${(finalHtml.length / 1024).toFixed(1)} kB)`);
    }
  } finally {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
