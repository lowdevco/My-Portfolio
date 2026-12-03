export const SITE = "https://lowdevco.vercel.app";

export const DEFAULTS = {
  title: "Muhammad Irfan | Full Stack Developer Portfolio",
  description:
    "Muhammad Irfan - Full Stack Developer crafting digital masterpieces with React, Node.js, Python, and more.",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  ogTitle: "Muhammad Irfan | Full Stack Developer Portfolio",
  ogDescription:
    "Muhammad Irfan - Full Stack Developer crafting high-performance, user-centric web applications.",
  ogUrl: `${SITE}/`,
  twTitle: "Muhammad Irfan | Full Stack Developer Portfolio",
  twDescription:
    "Muhammad Irfan - Full Stack Developer crafting high-performance, user-centric web applications.",
  twUrl: `${SITE}/`,
};

export const PAGES = {
  "/": {},
  "/projects": {
    title: "Projects | Muhammad Irfan — Full Stack Developer",
    description:
      "Web applications built by Muhammad Irfan with React, Django and Python — including Xeflow, ResoniQ, Movie Box and Orgado.",
  },
  "/terminal": {
    title: "Terminal | Muhammad Irfan — Full Stack Developer",
    description:
      "Explore Muhammad Irfan's portfolio from an interactive terminal: projects, skills, experience and contact, the developer way.",
  },
};

export const NOT_FOUND = {
  title: "404 — Page not found | Muhammad Irfan",
  robots: "noindex, follow",
};

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const isNotFound = !Object.hasOwn(PAGES, path);
  const page = isNotFound ? NOT_FOUND : PAGES[path];
  const url = `${SITE}${path === "/" ? "/" : path}`;
  const title = page.title ?? DEFAULTS.title;
  const desc = page.description;

  return {
    path,
    isNotFound,
    canonicalUrl: isNotFound ? null : url,
    title,
    description: desc ?? DEFAULTS.description,
    robots: page.robots ?? DEFAULTS.robots,
    ogTitle: page.title ?? DEFAULTS.ogTitle,
    ogDescription: desc ?? DEFAULTS.ogDescription,
    ogUrl: url,
    twTitle: page.title ?? DEFAULTS.twTitle,
    twDescription: desc ?? DEFAULTS.twDescription,
    twUrl: url,
  };
}
