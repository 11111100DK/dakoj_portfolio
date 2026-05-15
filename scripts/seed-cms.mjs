/**
 * One-time / repeatable seed: data/cms.json from projects-data.js + index defaults.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { uiUxProjects, graphicProjects, feProjects } from "../assets/js/projects-data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function mapProject(p, i) {
  return {
    id: p.slug,
    slug: p.slug,
    title: p.title,
    description: p.description || "",
    tags: p.tags || [],
    image: p.image,
    href: p.href,
    ctaLabel: p.ctaLabel || (p.href?.startsWith("http") ? "Open Link" : "View Case Study"),
    visible: true,
    order: i,
  };
}

const cms = {
  version: 1,
  updatedAt: new Date().toISOString(),
  home: {
    hero: {
      introLine1: "Xin chào, I'm da'Koj",
      introLine2: "Welcome to My Portfolio!!!",
      introLead:
        "Hello, I'm Product Designer. I design scalable digital experiences — from feature strategy and user flows to UI systems and AI-assisted front-end.",
      portrait: "assets/img/Profile.png",
      portraitAlt: "Portrait",
    },
    stats: [
      { value: 2, suffix: "+", labelHtml: "Years in <strong>Product Design</strong>" },
      { value: 12, suffix: "+", labelHtml: "<strong>Projects &amp; Products</strong>" },
    ],
    social: [
      { label: "Email", href: "https://mail.google.com/", icon: "gmail" },
      { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
      { label: "Viber", href: "#", icon: "viber" },
      { label: "Zalo", href: "#", icon: "zalo" },
      { label: "GitHub", href: "https://github.com", icon: "github" },
      { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
      { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    ],
    connect: { headline1: "Let's", headline2: "Connect Me" },
    bio: {
      titleLine1: "Hello everyone,",
      titleLine2: "My name is Lê Nguyễn Đăng Khôi",
      chips: ["2002", "Ho Chi Minh City", "Viet Nam"],
      text: "I'm a Product Designer with a background in UI/UX, Graphic Design, and Front-end Development. I focus on turning ideas into real digital products — from research and user flows to scalable UI systems and implementation.",
    },
    skills: [
      "UX Research",
      "Interaction Design",
      "Wireframing & Prototyping",
      "Responsive Design",
      "User Flows",
      "Design Systems",
      "UI Consistency",
      "Component Thinking",
      "Branding",
      "Typography & Colors",
      "Illustration & Icons",
      "HTML / CSS / SCSS",
      "JavaScript",
      "Front-end Collaboration",
    ],
    education: [
      { badge: "Graduated", school: "Sai Gon University", sub: "Information Technology", dates: "2020-2024" },
      { badge: "Completed", school: "Keyframe", sub: "Graphic Design Course", dates: "2025" },
    ],
    experiences: [
      {
        role: "Product Designer",
        org: "ADNS – Blue Coral Team",
        dates: "May 2024 – April 2026",
        body: "I'm a UI/UX Designer passionate about crafting intuitive and engaging digital experiences. With a background in Graphic Design and Front-End Development, I bridge aesthetics with functionality to create seamless user interactions.",
      },
      {
        role: "Freelance Designer",
        dates: "August 2020 – Present",
        body: "I started working as a freelance graphic designer in August 2020. I have worked on a variety of projects including logos, posters, business cards, and social media graphics.",
      },
    ],
    quote: "Happiness is doing what you love, and success is loving what you do.",
    projectSections: {
      ui: {
        titleHtml: '<span class="accent">Projects</span><br> — Selected Work',
        lead: "A selection of products I've designed — focusing on usability, scalability, and real-world impact.",
      },
      graphic: {
        titleHtml: '<span class="accent">Graphic</span><br> &amp; Visual Work',
        lead: "A collection of visual and graphic design projects — exploring branding, composition, and creative direction.",
        bg: "#fafafa",
      },
      fe: {
        titleHtml: '<span class="accent">Development</span><br> Projects',
        lead: "Front-end builds and implementation work — from static sites to dashboard UI.",
      },
    },
    process: {
      titleHtml: 'How <span class="accent">I Design</span>',
      lead: "My approach focuses on solving real problems through structured thinking and scalable design. From understanding user needs to delivering production-ready UI, I work across the entire product lifecycle.",
      steps: [
        {
          title: "Research & Analysis",
          body: "Understanding the problem, user needs, and business goals through research and analysis.",
          image: "assets/img/placeholders/process-1.svg",
        },
        {
          title: "User Flow & Structure",
          body: "Mapping journeys, IA, and edge cases before pixels so engineering can estimate with confidence.",
          image: "assets/img/placeholders/process-2.svg",
        },
        {
          title: "Wireframe & Exploration",
          body: "Rapid sketches and low-fi flows to align stakeholders and test assumptions early.",
          image: "assets/img/placeholders/process-3.svg",
        },
        {
          title: "UI & Design System",
          body: "Visual language, tokens, and components that scale across platforms and handoff cleanly.",
          image: "assets/img/placeholders/process-4.svg",
        },
        {
          title: "AI-assisted Development",
          body: "Partnering with engineering using modern tooling to ship accessible, production-grade UI faster.",
          image: "assets/img/placeholders/process-5.svg",
        },
        {
          title: "Testing & Refinement",
          body: "Usability validation, analytics readouts, and polish until the experience feels inevitable.",
          image: "assets/img/placeholders/process-6.svg",
        },
      ],
    },
    designSystem: {
      titleHtml: '<span class="accent">Design System</span> <br> &amp; UI Kit Library',
      lead: "I build scalable design systems to ensure consistency, efficiency, and flexibility across products.",
      slides: [
        { src: "assets/img/placeholders/project.svg", alt: "" },
        { src: "assets/img/placeholders/process-2.svg", alt: "" },
        { src: "assets/img/placeholders/process-4.svg", alt: "" },
        { src: "assets/img/placeholders/process-5.svg", alt: "" },
        { src: "assets/img/placeholders/process-6.svg", alt: "" },
      ],
    },
    productShowcase: {
      titleHtml: '<span class="accent">Products</span>',
      lead: "I build scalable design systems to ensure consistency, efficiency, and flexibility across products.",
      images: [
        { src: "assets/img/placeholders/project.svg", alt: "" },
        { src: "assets/img/placeholders/process-3.svg", alt: "" },
        { src: "assets/img/placeholders/process-4.svg", alt: "" },
        { src: "assets/img/placeholders/process-5.svg", alt: "" },
        { src: "assets/img/placeholders/process-6.svg", alt: "" },
      ],
    },
    contact: {
      titleHtml: 'Let\'s <span class="accent">Build</span><br />Something <span class="accent">Together</span>',
      lead: "I'm always open to discussing new opportunities, collaborations, or product ideas. Whether you're building a product or improving an existing one — let's connect.",
    },
  },
  projects: {
    uiUx: uiUxProjects.map(mapProject),
    graphic: graphicProjects.map(mapProject),
    frontend: feProjects.map(mapProject),
  },
};

const out = path.join(root, "data", "cms.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(cms, null, 2), "utf8");
console.log("Wrote", out);
