/**
 * Portfolio project content — edit slugs, titles, hrefs, and per-card CTA here.
 * Optional field: ctaLabel (example: "View Case Study", "View Project", "Open Demo")
 */

const P = "assets/img/placeholders/project.svg";

/** Figma rhythm: 2 wide + 3 tall (+ repeat). Last solo card stays wide. */
function withLayoutRows(list) {
  const largeAt = new Set([0, 1 ]);
  return list.map((p, i) => ({
    ...p,
    row: largeAt.has(i) ? "large" : "tall",
  })); 
}

export const uiUxProjects = withLayoutRows([
  {
    slug: "connectortag",
    title: "Connector Tag",
    ctaLabel: "View Case Study",
    tags: ["Social", "Matching", "UX"],
    description:
      "A social app that connects users through a smart tag-based matching system.",
    image: "assets/img/Project/ConnectorTag.png",
    href: "projects/connectortag.html",
  },
  {
    slug: "qtablepos",
    title: "QTable POS",
    tags: ["POS", "Mobile", "SMB"],
    description:
      "A mobile POS solution designed to help small business owners manage sales easily and efficiently.",
    image: "assets/img/Project/QTablePOS.png",
    href: "projects/qtablepos.html",
  },
  {
    slug: "netiq",
    title: "NetIQ",
    tags: ["Website", "Corporate", "UI"],
    description:
      "A corporate website showcasing NetIQ's technology services and solutions.",
    image: "assets/img/Project/NetIQ.png",
    href: "projects/netiq.html",
  },
  {
    slug: "truemotocareapp",
    title: "True Moto Care App",
    tags: ["Mobile", "Booking", "E-commerce"],
    description:
      "A mobile app for booking services and purchasing products for motorcycle care.",
    image: "assets/img/Project/TrueMotoCareApp.png",
    href: "projects/truemotocareapp.html",
  },
  {
    slug: "weddi",
    title: "Weddi",
    tags: ["Web App", "Wedding", "CMS"],
    description:
      "A wedding website platform with built-in content and guest management system.",
    image: "assets/img/Project/Weddi.png",
    href: "projects/weddi.html",
  },
  {
    slug: "feelshop",
    title: "FeelShop",
    tags: ["E-commerce", "System", "UI"],
    description:
      "A scalable e-commerce platform built as a template/plugin system for brands.",
    image: "assets/img/Project/FeelShop.png",
    href: "projects/feelshop.html",
  },
  {
    slug: "sbsschool",
    title: "SBS School",
    tags: ["Website", "Education", "UX"],
    description:
      "An educational website for student enrollment and program introduction.",
    image: "assets/img/Project/SBSSchool.png",
    href: "projects/sbsschool.html",
  },
  {
    slug: "tmcbooking",
    title: "TMC Booking",
    tags: ["Website", "Booking", "Service"],
    description:
      "A service booking website for motorcycle maintenance and repair.",
    image: "assets/img/Project/TMCBooking.png",
    href: "projects/tmcbooking.html",
  },
  {
    slug: "qtablebooking",
    title: "QTable Booking",
    tags: ["Booking", "Dashboard", "SaaS"],
    description:
      "A booking platform with a management dashboard for service-based businesses.",
    image: "assets/img/Project/QTableBooking.png",
    href: "projects/qtablebooking.html",
  },
  {
    slug: "talentnet",
    title: "Talentnet",
    tags: ["Website", "Corporate", "Branding"],
    description:
      "A corporate website presenting Talentnet's services and brand identity.",
    image: "assets/img/Project/Talentnet.png",
    href: "projects/talentnet.html",
  },
  {
    slug: "eudrdashboard",
    title: "EUDR Dashboard",
    tags: ["Dashboard", "Data", "Agriculture"],
    description:
      "A data-driven dashboard for managing agricultural harvesting and traceability.",
    image: "assets/img/Project/EUDRDashboard.png",
    href: "projects/eudrdashboard.html",
  },
  {
    slug: "drduydangpham",
    title: "Dr. Duy Dang Pham",
    tags: ["Personal Brand", "Landing Page", "Content"],
    description:
      "A personal landing page showcasing Dr. Duy Dang Pham's profile, articles, and professional insights.",
    image: "assets/img/Project/DrDuyDangPham.png",
    href: "projects/drduydangpham.html",
  },
  {
    slug: "etchlab",
    title: "Etch Lab",
    tags: ["Website", "Industrial", "Branding"],
    description:
      "A branding-focused website for a metal processing and manufacturing company.",
    image: "assets/img/Project/EtchLab.png",
    href: "projects/etchlab.html",
  },
  {
    slug: "dearourcommunity",
    title: "Dear Our Community",
    tags: ["Website", "Community", "Branding"],
    description:
      "A community-driven website designed to connect and engage users.",
    image: "assets/img/Project/DearOurCommunity.png",
    href: "projects/dearourcommunity.html",
  },
  {
    slug: "cyberbase",
    title: "CyberBase",
    tags: ["Website", "Tech", "UI"],
    description:
      "A technology website presenting CyberBase's platform and solutions.",
    image: "assets/img/Project/CyberBase.png",
    href: "projects/cyberbase.html",
  },
  {
    slug: "feelplugin",
    title: "FeelPlugin",
    tags: ["Plugin", "E-commerce", "WordPress"],
    description:
      "A set of e-commerce plugins supporting login, reviews, and Zalo OA integration.",
    image: "assets/img/Project/FeelPlugin.png",
    href: "projects/feelplugin.html",
  },
  {
    slug: "doublel",
    title: "DoubleL",
    tags: ["Website", "Branding", "UI"],
    description:
      "A corporate website with a strong focus on brand identity and presentation.",
    image: "assets/img/Project/DoubleL.png",
    href: "projects/doublel.html",
  },
  {
    slug: "omnisync",
    title: "OmniSync",
    tags: ["Dashboard", "Integration", "SaaS"],
    description:
      "A system for managing and synchronizing Zalo OA communication for businesses.",
    image: "assets/img/Project/OmniSync.png",
    href: "projects/omnisync.html",
  },
  {
    slug: "tabbpaywiz",
    title: "Tabb Paywiz",
    tags: ["Website", "Product", "Landing"],
    description: "A landing page introducing the Paywiz payment plugin.",
    image: "assets/img/Project/TabbPaywiz.png",
    href: "projects/tabbpaywiz.html",
  },
  {
    slug: "whitecoat",
    title: "WhiteCoat",
    tags: ["Website", "Rewards", "UX"],
    description:
      "A rewards platform where users can redeem gifts and manage benefits.",
    image: "assets/img/Project/WhiteCoat.png",
    href: "projects/whitecoat.html",
  },
  {
    slug: "startflow",
    title: "StartFlow",
    tags: ["Website", "Blog", "Content"],
    description:
      "A blog platform focused on workflows and productivity content.",
    image: "assets/img/Project/StartFlow.png",
    href: "projects/startflow.html",
  },
]);

export const graphicProjects = withLayoutRows([
  {
    slug: "l7-design",
    title: "L7 Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/L7.png",
    href: "projects/l7-design.html",
  },
  {
    slug: "poster-design",
    title: "Poster Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/Poster.png",
    href: "projects/poster-design.html",
  },
  {
    slug: "world-cup-26-collection",
    title: "World Cup 26 Collection",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/WC26.png",
    href: "projects/world-cup-26-collection.html",
  },
  {
    slug: "football-star-card",
    title: "Football Star Card",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/FootballStar.png",
    href: "projects/football-star-card.html",
  },
  {
    slug: "qtable-design",
    title: "Qtable Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/QTable-design.png",
    href: "projects/qtable-design.html",
  },
  {
    slug: "skyllecta-design",
    title: "Skyllecta Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/Skyllecta.png",
    href: "projects/skyllecta-design.html",
  },
  {
    slug: "vietnam-card",
    title: "Vietnam Card",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/VN.png",
    href: "projects/vietnam-card.html",
  },
  {
    slug: "illustration",
    title: "Illustration",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/Illustration.png",
    href: "projects/illustration.html",
  },
  {
    slug: "sbb-design",
    title: "SBB Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/SBB.png",
    href: "projects/sbb-design.html",
  },
  {
    slug: "banner",
    title: "Banner",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/Banner.png",
    href: "projects/banner.html",
  },
  {
    slug: "logo-design",
    title: "Logo Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/Logo.png",
    href: "projects/logo-design.html",
  },
  {
    slug: "artwork",
    title: "Artwork",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/Artwork.png",
    href: "projects/artwork.html",
  },
  {
    slug: "game-card-design",
    title: "Game Card Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/GameCard.png",
    href: "projects/game-card-design.html",
  },
  {
    slug: "football-allstar-card",
    title: "Football All Star Card",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/FootbalAllstar.png",
    href: "projects/football-allstar-card.html",
  },
  {
    slug: "ambition-football-card",
    title: "Ambition Football Card",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/AmbitionFootball.png",
    href: "projects/ambition-football-card.html",
  },
  {
    slug: "breakthrough-football-card",
    title: "Breakthrough Football Card",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/BreakthroughFootball.png",
    href: "projects/breakthrough-football-card.html",
  },
  {
    slug: "vleague-card",
    title: "VLeague Card",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/VLeague.png",
    href: "projects/vleague-card.html",
  },
  {
    slug: "collectibles-card-design",
    title: "Collectibles Card Design",
    ctaLabel: "View Project",
    tags: [],
    description: "",
    image: "assets/img/Project/CollectiblesCard.png",
    href: "projects/collectibles-card-design.html",
  },

]);

export const feProjects = withLayoutRows([
  {
    slug: "cyber-base",
    title: "Cyber Base",
    ctaLabel: "View Build",

    tags: ["HTML", "SCSS", "Landing Page"],
    description: "Static build with modular SCSS and inclusive patterns.",
    image: "assets/img/Project/CyberBase.png",
    href: "https://11111100dk.github.io/Cyberbase/",
  },
  {
    slug: "asset-management-system",
    title: "Asset Management System",
    ctaLabel: "View Github",
    tags: ["Dashboard UI", "Asset Tracking", "c#"],
    description: "An internal tool UI for tracking and managing company assets with focus on clarity and efficiency.",
    image: "assets/img/Project/Asset.png",
    href: "https://github.com/11111100DK/Asset_Management",
  },
  {
    slug: "tabb",
    title: "TabB",
    ctaLabel: "View Github",

    tags: ["HTML", "SCSS", "Web Identity"],
    description: "Official website for Tabb.sh—a bio link tool with clean layout and brand-forward design.",
    image: "assets/img/Project/TabbPaywiz.png",
    href: "https://github.com/11111100DK/Tabb",
  }
]);
