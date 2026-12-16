import promyc from "../assets/image/project/promyc.webp";
import MovieBox from "../assets/image/project/movie-box.webp";
import weather from "../assets/image/project/weather.webp";
import orgado from "../assets/image/project/orgado.webp";
import xeflow from "../assets/image/project/xeflow.webp";
import eclat from "../assets/image/project/eclat.webp";
import resoniq from "../assets/image/project/resoniq.webp";
import dailydish from "../assets/image/project/dailydish.webp";
import retail from "../assets/image/project/800retail.webp";
import claude from "../assets/image/project/claude-skill.webp";
import mesh from "../assets/image/project/mesh-link.webp";
import orbit from "../assets/image/project/orbit.webp";
import waves from "../assets/image/project/waves.webp";
import wa from "../assets/image/project/whatsapp-commune.webp";
import xenai from "../assets/image/project/xen-ai.webp";
import xenon from "../assets/image/project/xenon-studio.webp";
import faijas from "../assets/image/project/faijas-portfolio.webp";
import system from "../assets/image/project/system.webp";


// HOW TO SELECT FEATURED PROJECTS FOR THE HOME PAGE:

// Simply add the property `featured: true` to any project object below.
// The featured projects section on the Home page will automatically display
// up to 4 projects that have `featured: true`. All other projects will only
// appear on the "All Projects" page.

export const projects = [
  {
    title: "Orgado E-Commerce",
    description:
      "A modern, responsive e-commerce frontend for organic farm produce. Built with React, Vite, and Tailwind, featuring a dynamic shopping cart, wishlist, and mobile-friendly navigation.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/lowdevco/Orgado",
    link: "https://orgado-zeta.vercel.app/",
    image: orgado,
    featured: true,
  },
  {
    title: "Skies",
    description:
      "A high-performance weather engine providing real-time meteorological data and environmental analytics through a clean, glassmorphic interface.",
    tags: ["HTML", "Tailwind CSS", "JS", "API"],
    github: "https://github.com/lowdevco/Skies",
    link: "https://lowdevco.github.io/Skies/",
    image: weather,
  },
  {
    title: "Pro MYC",
    description:
      "Pro-myc, is a professional multi-section landing page for a biotech-driven vegan mycoprotein ingredient. It features a modern, high-contrast aesthetic designed to showcase sustainable food technology.",
    tags: ["HTML", "Bootstrap", "CSS"],
    github: "https://github.com/lowdevco/Pro-myc",
    link: "https://lowdevco.github.io/Pro-myc/",
    image: promyc,
  },
  {
    title: "Movie Box",
    description:
      "A sleek movie discovery application built with React and Vite, featuring live OMDb API search and a modern glassmorphic interface.",
    tags: ["React", "JS", "Vite", "API"],
    github: "https://github.com/lowdevco/Movie-Box",
    link: "https://movie-box-kappa-sand.vercel.app/",
    image: MovieBox,
    featured: true,
  },
  {
    title: "Xeflow",
    description:
      "service-oriented billing web application engineered to streamline complex client invoicing, dynamic tax calculations, financial status tracking, and secure print-ready PDF generation.",
    tags: ["React", "Django", "SQL", "Tailwind", "Rest API"],
    github: "https://github.com/lowdevco/XeFlow",
    link: "https://xeflow.vercel.app/",
    image: xeflow,
  },
  {
    title: "ResoniQ",
    description:
      "Resoniq is a collaborative music listening web application that lets multiple people listen to music together in real time.",
    tags: ["React", "Django", "Websocket"],
    github: "https://github.com/lowdevco/ResoniQ",
    link: "https://resoniq-music.vercel.app/",
    image: resoniq,
    featured: true,
  },
  {
    title: "Daily Dish",
    description:
      "A sleek and responsive recipe browsing platform where users can discover recipes from around the world, search for their favorite dishes, and filter meals by category or cuisine.",
    tags: ["HTML", "Bootstrap", "CSS"],
    github: "https://github.com/lowdevco/Daily-Dish",
    link: "https://lowdevco.github.io/Daily-Dish/",
    image: dailydish,
  },
  {
    title: "Eclat Cafe",
    description:
      "This project showcases an elegant navigation bar, interactive menu cards, and a stylish layout with HTML and CSS. Built with a minimal aesthetic",
    tags: ["HTML", "Bootstrap", "CSS"],
    github: "https://github.com/lowdevco/Eclat-Cafe",
    link: "https://lowdevco.github.io/Eclat-Cafe/",
    image: eclat,
  },

    {
    title: "Mesh Link",
    description:
      "MeshLink is a sleek peer-to-peer file-sharing platform designed for seamless device-to-device transfers. Built with a clean, minimal interface and modern web technologies, it focuses on simplicity, privacy, and effortless file sharing",
    tags: ["HTML", "JS", "CSS", "PWA"],
    github: "https://github.com/lowdevco/Mesh-Link",
    link: "https://mesh-link.onrender.com/",
    image: mesh,
  },
    {
    title: "Orbit",
    description:
      "Orbit is a project management web app for organizing projects, tasks, and productivity workflows, built with Django and a dashboard-based interface",
    tags: ["Django", "Tailwind", "React"],
    github: "https://github.com/lowdevco/Orbit",
    link: "https://orbit-8bib.onrender.com/",
    image: orbit,
    featured: true,
  },
    {
    title: "800 Retail",
    description:
      "800 Retail is a corporate website for a global retail solutions company, showcasing its retail design, fixtures, LED, lighting, manufacturing capabilities, projects, and services",
    tags: ["Django", "HTML templates", "CSS", "CMS"],
    github: "https://github.com/lowdevco/800-Retail",
    link: "https://800retail.com/",
    image: retail,
  },
    {
    title: "Xen Ai Media",
    description:
      "Xen AI Media is an AI-focused creative agency website showcasing AI video production, social media content, branding, and generative visual services ( Previous Website )",
    tags: ["HTML", "CSS"],
    github: "https://github.com/lowdevco/Xen-Ai-Media",
    link: "https://xenaimedia.vercel.app/",
    image: xenai,
  },
    {
    title: "Whatsapp Commune",
    description:
      "WhatsApp Commune is a Playwright-based automation tool for programmatically interacting with WhatsApp Web through browser automation.",
    tags: ["Django", "React", "Playwright"],
    github: "https://github.com/lowdevco/Whatsapp-Commune",
    // link: "",
    image: wa,
  },
    {
    title: "Waves Laundry",
    description:
      "Waves Laundry is a full-stack laundry and dry-cleaning website with online booking, dynamic content, and an admin dashboard for managing services, enquiries, blogs, and media",
    tags: ["Django", "HTML Template", "Tailwind"],
    github: "https://github.com/lowdevco/Waves",
    link: "https://waveslaundry.ae/",
    image: waves,
  },
    {
    title: "Claude SEO Skill",
    description:
      "Claude SEO is a command-line SEO toolkit designed to analyze websites, identify SEO issues, and generate actionable optimization insights",
    tags: ["Claude-Skill"],
    github: "https://github.com/lowdevco/claude-seo",
    link: "https://www.agensi.io/skills/seo-skill",
    image: claude,
  },
    {
    title: "Xenon Studio",
    description:
      "Xenon Studio is an AI media generation platform that brings multiple video and image models into one interface through their official APIs.",
    tags: ["Django", "Redis", "Celery", "Tailwind", "API", "Gen-Ai"],
    github: "https://github.com/lowdevco/Xenon-Studio",
    // link: "",
    image: xenon,
  },
    {
    title: "Effects Claude Skill",
    description:
      "Video Editing Effects is a Claude Code skill that adds 51 AI-assisted visual effects to videos, with automatic face tracking and video processing",
    tags: ["Claude-Skill"],
    github: "https://github.com/lowdevco/Video-editing-effects",
    link: "https://www.agensi.io/skills/effects",
    image: claude,
  },
    {
    title: "ClipForge Claude Skill",
    description:
      "ClipForge is a Claude skill that finds the best moments in videos and turns them into edited vertical clips for Shorts, Reels, and TikTok",
    tags: ["Claude-Skill"],
    github: "https://github.com/lowdevco/Clip-Forge",
    link: "https://www.agensi.io/skills/clip-forge",
    image: claude,
  },
    {
    title: "AI Creator Portfolio",
    description:
      "A portfolio website for an AI content creator Faijas P, showcasing AI-generated videos, visuals, creative projects, and the tools and workflows behind them.",
    tags: ["React", "Tailwind"],
    // github: "https://github.com/lowdevco/Clip-Forge",
    link: "https://faijas.vercel.app",
    image: faijas,
  },
      {
    title: "System-Operator",
    description:
      "Hybrid task routing enables AI to seamlessly interact with and control Windows machines, intelligently navigating and executing tasks across local and cloud environments",
    tags: ["Ai Plugin"],
    github: "https://github.com/lowdevco/System-Operator",
    // link: "https://faijas.vercel.app",
    image: system,
  },
];
