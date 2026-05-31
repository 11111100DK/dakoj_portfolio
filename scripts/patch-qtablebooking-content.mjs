/**
 * Apply QTable Booking case study content → cms.json + regenerate qtablebooking.html
 *   node scripts/patch-qtablebooking-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile, syncUiUxCardFromDetail } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "qtablebooking");
if (idx < 0) {
  console.error("qtablebooking not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "QTable Booking";
card.tags = [
  "Product Design",
  "UX Research",
  "Booking Platform",
  "Dashboard Design",
  "Sports Tech",
];
card.image = card.image || "assets/img/Project/QTableBooking.png";

card.detail = {
  sectionVisibility: prev.sectionVisibility || {
    hero: true,
    overview: true,
    problem: true,
    research: true,
    sitemap: true,
    userflow: true,
    wireframes: true,
    uidesign: true,
    designsystem: true,
    impact: true,
    explore: true,
  },
  hero: {
    eyebrow: "Making sports venue booking faster — for players and venue owners.",
    exploreUrl: prev.hero?.exploreUrl || "#",
    exploreCta: "Explore Case Study",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/QTableBooking.png", alt: "QTable Booking — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "QTable is a sports venue booking platform built to simplify how players discover and reserve sports facilities while helping venue owners manage bookings, schedules, and operations more efficiently.",
      "The platform combines a consumer-facing booking experience with a management dashboard, allowing users to find available courts in real time while giving businesses better operational visibility.",
      "A sports booking platform designed to simplify court reservations, automate venue management, and create a smoother experience across the entire booking journey.",
    ],
    platform: "Responsive Website + Dashboard",
    industry: "Sports Technology / Booking Platform",
    team: "Small Product Team",
    timeline: "2 Months",
    teamStructure: ["Stakeholders", "Product Designer", "Developers"],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "UX Researcher & UX/UI Designer",
    checklist: [
      "UX Research",
      "User Interviews",
      "Information Architecture",
      "User Flows",
      "Wireframing",
      "UI Design",
      "Prototyping",
    ],
    users: ["Sports players", "Venue owners", "Venue staff", "Coaches"],
    why: "Sports venue booking remains fragmented, manual, and difficult to manage efficiently.",
    hmw: "How might we simplify sports booking while helping venue owners operate more efficiently?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Time-Consuming Booking Process",
        desc: "Booking sports venues often relies on calls, social media, or messaging platforms.",
        symptoms: [
          "No real-time availability visibility",
          "Too many manual booking steps",
          "Slow communication with venue owners",
        ],
      },
      {
        n: 2,
        title: "Inefficient Venue Management",
        desc: "Venue owners struggle with fragmented operational tools.",
        symptoms: [
          "Scheduling managed manually",
          "Revenue tracking is unclear",
          "Staff coordination lacks structure",
        ],
      },
      {
        n: 3,
        title: "Poor Booking Visibility & Reminders",
        desc: "Users frequently forget schedules or struggle to manage recurring bookings.",
        symptoms: [
          "No automatic reminders",
          "Hard to track booking history",
          "Limited flexibility for recurring reservations",
        ],
      },
    ],
    bizGoals: [
      "Create a scalable sports booking ecosystem",
      "Improve venue operation efficiency",
      "Increase booking conversion and retention",
      "Support future sports-related services",
    ],
    userGoals: [
      "Find and book venues quickly",
      "View availability in real time",
      "Receive booking reminders",
      "Manage schedules effortlessly",
    ],
  },
  research: {
    summaryIntro:
      "Research combined user interviews, stakeholder discussions, and competitor analysis to understand booking behaviors, operational challenges, and unmet needs across both players and venue managers (4 frequent sports players, 3 venue owners/managers, 3 users familiar with booking platforms).",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "QTable Booking research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Real-time availability drives decisions — players wanted instant visibility into available time slots instead of contacting venues manually.",
      },
      {
        label: "Insight 02",
        body: "Venue owners need operational clarity — managing schedules, approvals, and revenue in one system became a critical requirement.",
      },
      {
        label: "Insight 03",
        body: "Mobile usability strongly impacts booking — many users booked venues on mobile and expected quick, low-friction experiences.",
      },
    ],
    userQuotes: [
      "\"I just want to book a court in a few steps without messaging multiple places.\"",
      "\"A clear dashboard would save us hours managing schedules.\"",
      "\"Automatic reminders would help me stop missing games.\"",
    ],
    functionalNeedsList: [
      "Real-time venue availability",
      "Quick booking process",
      "Booking reminders",
      "Revenue tracking",
      "Staff permissions",
      "Booking history",
    ],
    emotionalNeedsList: [
      "Feel confident during booking",
      "Save time and reduce friction",
      "Stay organized with schedules",
      "Trust venue availability",
    ],
    worksWell: [
      {
        title: "1. Real-Time Court Availability",
        body: "Users can instantly check available courts and time slots.",
        note: "→ Eliminates manual back-and-forth communication.",
      },
      {
        title: "2. Quick Booking Flow",
        body: "A simplified reservation experience with minimal steps.",
        note: "→ Saves time during booking.",
      },
      {
        title: "3. Smart Notifications",
        body: "Automatic reminders and booking updates.",
        note: "→ Reduces missed reservations.",
      },
      {
        title: "4. Venue Management Dashboard",
        body: "A centralized dashboard for schedules, bookings, and operations.",
        note: "→ Simplifies venue management.",
      },
      {
        title: "5. Revenue Analytics",
        body: "Track bookings and earnings over time.",
        note: "→ Helps venue owners make better business decisions.",
      },
      {
        title: "6. Flexible Service Add-ons",
        body: "Support additional services such as coaches, drinks, or equipment rentals.",
        note: "→ Creates a personalized booking experience.",
      },
    ],
  },
  sitemap: {
    intro:
      "The information architecture was designed around two connected experiences: sports booking and venue operations management — reducing friction for players while giving venue owners control across search, venue detail, booking, user dashboard, venue dashboard, and notifications.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "QTable Booking site map" }],
  },
  userflow: {
    intro:
      "Critical journeys include venue booking (search → filters → venue detail → time slot → payment → confirmation), user onboarding, booking management from the user dashboard, venue schedule management, and revenue monitoring — each with clear decision points and success states.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "QTable Booking user flow" }],
  },
  wireframes: {
    intro:
      "Wireframes validated booking efficiency, scheduling visibility, and dashboard usability — exploring homepage, venue listing, venue detail, booking flow, user dashboard, and venue owner dashboard with a focus on reducing unnecessary steps and improving discoverability.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "QTable Booking wireframes" }],
  },
  uidesign: {
    intro:
      "The interface was designed to feel fast, clear, and reliable — balancing operational clarity with an approachable booking experience through quick booking actions, real-time status updates, streamlined filtering, and mobile-first usability.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "QTable Booking UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "QTable Booking UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "QTable Booking UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "The design system supports scalability across customer booking and operational dashboards — with typography hierarchy, spacing system, grid layout, and components including booking cards, schedule calendar, search filters, dashboard tables, analytics widgets, and notification components.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "QTable Booking design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Reduced friction in booking journeys",
      "Improved booking visibility",
      "Simplified venue operations",
      "Better mobile booking usability",
    ],
    improvements: [
      "Faster booking process",
      "Better schedule transparency",
      "More structured operational management",
      "Improved customer communication",
    ],
    future: [
      "Coach booking integration",
      "Equipment rental services",
      "Loyalty rewards system",
      "Tournament management",
      "Community-based sports matching",
    ],
  },
  explore: {
    title: "Explore QTable",
    text: "Experience a smarter way to discover sports venues, manage reservations, and streamline sports facility operations.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "#",
    ctaLabel: "View Prototype",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "QTable Booking live product" }],
  },
  next: prev.next || { slug: "talentnet", title: "Talentnet" },
};

syncUiUxCardFromDetail(card);
cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "qtablebooking" });
console.log("Regenerated:", written.join(", "));
