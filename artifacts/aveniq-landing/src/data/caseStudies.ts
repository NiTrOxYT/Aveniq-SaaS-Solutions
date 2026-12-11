import type { ProofRow, SemanticConcept } from "@/components/SemanticAnswerBlocks";

export interface CaseStudy {
  slug: string;
  projectTitle: string;
  category: string;
  liveUrl?: string;
  headline: string;
  summary: string;
  problemStatement: string;
  architectureSummary: string;
  steps: string[];
  proofHeaders: [string, string, string];
  proofRows: ProofRow[];
  concepts: SemanticConcept[];
  measuredAt: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "cafe-ordering-billing-system",
    projectTitle: "Cafe Ordering & Billing System",
    category: "Hospitality CRM & POS",
    liveUrl: "https://menu.theaveniq.site",
    headline: "Real-Time Café Table Ordering & Billing Platform",
    summary:
      "Production app at menu.theaveniq.site unifying QR table ordering and counter billing into one browser-ready café workflow.",
    problemStatement:
      "Cafés running separate paper menus and manual billing registers lose order context between the table and counter, forcing staff to re-enter tickets and reprint menus whenever items or prices change.",
    architectureSummary:
      "Built as a lightweight web client backed by cloud database state so guests browse and submit table orders from mobile browsers while staff process billing from one shared view.",
    steps: [
      "Digitize menu items, modifiers, and table identifiers into a structured cloud catalog.",
      "Serve mobile-ready table views directly in the browser with no app installation required.",
      "Route incoming table orders directly into the café billing workflow for single-pass settlement.",
      "Update pricing and item availability live without reprinting physical menu sheets.",
    ],
    proofHeaders: ["Verification Metric", "Measured Value", "Source / Verification Method"],
    proofRows: [
      {
        metric: "Production Endpoint",
        specification: "HTTP 200 OK",
        detail: "Verified live response from https://menu.theaveniq.site",
      },
      {
        metric: "Time to First Byte (TTFB)",
        specification: "0.786s",
        detail: "Measured via cold HTTP GET to https://menu.theaveniq.site",
      },
      {
        metric: "Initial HTML Payload",
        specification: "3,257 bytes",
        detail: "Measured HTML shell transfer size prior to lazy asset load",
      },
      {
        metric: "System Scope",
        specification: "Ordering + Billing",
        detail: "Combined table order capture and counter billing workflow",
      },
    ],
    concepts: [
      {
        concept: "Browser-First Table Ordering",
        meaning: "Eliminates native app download friction so any café guest with a phone camera can browse and order immediately.",
      },
      {
        concept: "Unified Order-to-Bill State",
        meaning: "Keeps table items and billing totals synchronized in one CRM surface instead of re-keying paper tickets.",
      },
    ],
    measuredAt: "2026-12-12",
  },
  {
    slug: "guest-experience-ird-pms",
    projectTitle: "Guest Experience Solutions",
    category: "Hospitality CRM (IRD, PMS & Billing)",
    liveUrl: "https://ird.theaveniq.site",
    headline: "In-Room Dining (IRD), Property Management & Billing Suite",
    summary:
      "Hospitality CRM at ird.theaveniq.site combining In-Room Dining (IRD), Property Management System (PMS), and guest folio billing.",
    problemStatement:
      "Hospitality properties often split room management, in-room dining requests, and guest folio billing across disconnected tools, creating reconciliation errors at checkout.",
    architectureSummary:
      "Consolidates IRD order intake, room status tracking, and itemized folio billing inside one cloud CRM interface accessible across staff workstations.",
    steps: [
      "Model rooms, guest stays, and IRD menu items under unified property records.",
      "Capture in-room dining requests digitally and attach charges directly to guest folios.",
      "Track room-level service status and settlement readiness in real time.",
      "Generate clean itemized billing summaries at guest checkout.",
    ],
    proofHeaders: ["Verification Metric", "Measured Value", "Source / Verification Method"],
    proofRows: [
      {
        metric: "Production Endpoint",
        specification: "HTTP 200 OK",
        detail: "Verified live response from https://ird.theaveniq.site",
      },
      {
        metric: "Time to First Byte (TTFB)",
        specification: "0.557s",
        detail: "Measured via HTTP GET to https://ird.theaveniq.site",
      },
      {
        metric: "Initial HTML Payload",
        specification: "1,018 bytes",
        detail: "Lightweight entry document serving the CRM application",
      },
      {
        metric: "Integrated Modules",
        specification: "IRD + PMS + Billing",
        detail: "Single system connecting dining requests, property state, and guest settlement",
      },
    ],
    concepts: [
      {
        concept: "In-Room Dining (IRD) Integration",
        meaning: "Connects room service orders straight to the property folio so charges are reconciled automatically at checkout.",
      },
      {
        concept: "Property Management & Folio Sync",
        meaning: "Aligns room occupancy state with guest billing to eliminate manual end-of-stay adjustments.",
      },
    ],
    measuredAt: "2026-12-12",
  },
  {
    slug: "annex-consultancy-platform",
    projectTitle: "Annex Consultancy",
    category: "Web App & SaaS",
    liveUrl: "https://annex-consultancy.vercel.app",
    headline: "Global Student Counseling Web Platform for Annex Consultancy",
    summary:
      "Full-stack web platform at annex-consultancy.vercel.app supporting global student counseling built on 15+ years of placement experience.",
    problemStatement:
      "Prospective international students need clear program discovery, transparent guidance, and fast page loads across regions without getting lost in fragmented PDF brochures.",
    architectureSummary:
      "Delivered on Vercel edge infrastructure with full server-rendered/static HTML delivery so landing pages return complete content immediately in the first HTTP response.",
    steps: [
      "Structure global university and placement guidance into clear service pathways.",
      "Pre-render complete HTML documents at the edge for fast initial paint and search indexing.",
      "Provide direct student inquiry capture and structured counseling intake.",
      "Host on Vercel edge CDN with HTTPS and instant asset delivery.",
    ],
    proofHeaders: ["Verification Metric", "Measured Value", "Source / Verification Method"],
    proofRows: [
      {
        metric: "Production Endpoint",
        specification: "HTTP 200 OK",
        detail: "Verified live response from https://annex-consultancy.vercel.app",
      },
      {
        metric: "Time to First Byte (TTFB)",
        specification: "0.335s",
        detail: "Measured via HTTP GET to https://annex-consultancy.vercel.app",
      },
      {
        metric: "Initial HTML Payload",
        specification: "100,563 bytes",
        detail: "Full rendered HTML delivered in the initial HTTP 200 response",
      },
      {
        metric: "Domain Legacy",
        specification: "15+ Years",
        detail: "Student counseling organization digitizing global placement workflows",
      },
    ],
    concepts: [
      {
        concept: "First-Byte HTML Delivery",
        meaning: "Serving 100 KB of rendered HTML in 0.335s lets search crawlers and international students read program details without waiting for heavy client scripts.",
      },
      {
        concept: "High-Transparency Counseling Funnel",
        meaning: "Organizes placement steps clearly so prospective students can evaluate programs before booking a consultation.",
      },
    ],
    measuredAt: "2026-12-12",
  },
  {
    slug: "cafe-qr-menu-system",
    projectTitle: "Cafe QR Menu System",
    category: "SaaS Platform",
    liveUrl: "https://cafe.annex-consultancy.com",
    headline: "Cloud QR Menu & Real-Time Restaurant Ordering SaaS",
    summary:
      "Cloud QR restaurant ordering SaaS at cafe.annex-consultancy.com enabling mobile diners to browse digital menus and place live orders.",
    problemStatement:
      "Food businesses need a reliable digital menu that adapts across mobile screen sizes and updates order state in real time without per-device maintenance.",
    architectureSummary:
      "Responsive web frontend paired with cloud order state management so café teams manage menus and incoming guest orders concurrently.",
    steps: [
      "Structure menu categories, item descriptions, and pricing in cloud storage.",
      "Generate QR entry points linking table diners straight to the responsive menu.",
      "Stream submitted orders into the restaurant queue in real time.",
      "Scale across tables and service hours using stateless cloud hosting.",
    ],
    proofHeaders: ["Verification Metric", "Measured Value", "Source / Verification Method"],
    proofRows: [
      {
        metric: "Production Endpoint",
        specification: "HTTP 200 OK",
        detail: "Verified live response from https://cafe.annex-consultancy.com",
      },
      {
        metric: "Time to First Byte (TTFB)",
        specification: "0.656s",
        detail: "Measured via HTTP GET to https://cafe.annex-consultancy.com",
      },
      {
        metric: "Initial HTML Payload",
        specification: "1,372 bytes",
        detail: "Measured entry HTML served over HTTPS",
      },
      {
        metric: "Architecture Pattern",
        specification: "Cloud SaaS",
        detail: "Responsive mobile menu paired with real-time order synchronization",
      },
    ],
    concepts: [
      {
        concept: "Responsive QR Menu Delivery",
        meaning: "Adapts menu typography and ordering controls cleanly across mobile phones without pinch-zooming PDFs.",
      },
      {
        concept: "Real-Time Kitchen/Counter Sync",
        meaning: "Propagates guest order submissions immediately to staff dashboards.",
      },
    ],
    measuredAt: "2026-12-12",
  },
  {
    slug: "business-mail-dashboard",
    projectTitle: "Business Mail Dashboard",
    category: "Internal Operations Dashboard",
    headline: "Transactional Email Monitoring, Templates & Workflow Console",
    summary:
      "Internal email operations dashboard with real-time delivery monitoring, template management, automated dispatch, and retry logs.",
    problemStatement:
      "Engineering and operations teams lack visibility into transactional mail failures, bounce causes, and template versions when emails are triggered silently across backend webhooks.",
    architectureSummary:
      "Centralizes email delivery logs (`Queued`, `Sent`, `Delivered`, `Failed`), retry actions, and template/workflow triggers behind role-restricted operator authentication.",
    steps: [
      "Persist every outbound transactional email status and error payload into structured logs.",
      "Expose delivery health, failure filtering, and one-click retry actions inside the operator console.",
      "Manage reusable templates and automated workflow dispatch rules centrally.",
      "Restrict operational controls behind authenticated admin session and table-level checks.",
    ],
    proofHeaders: ["Verification Metric", "Measured Value", "Source / Verification Method"],
    proofRows: [
      {
        metric: "Tracked Delivery States",
        specification: "4 States",
        detail: "Queued, Sent, Delivered, and Failed logged with timestamps and error details",
      },
      {
        metric: "Recovery Workflow",
        specification: "One-Click Retry",
        detail: "Direct operator retry dispatch with audit-trail logging",
      },
      {
        metric: "Access Control",
        specification: "Admin Auth Gate",
        detail: "Protected behind authenticated operator verification before data access",
      },
      {
        metric: "Deployment Type",
        specification: "Internal Console",
        detail: "Private operational tool excluded from public search indexing via robots.txt",
      },
    ],
    concepts: [
      {
        concept: "Transactional Mail Observability",
        meaning: "Surfaces silent webhook or SMTP failures with exact error messages so missed lead notifications can be retried immediately.",
      },
      {
        concept: "Audit-Logged Operator Actions",
        meaning: "Records every retry and configuration change in activity logs for operational accountability.",
      },
    ],
    measuredAt: "2026-12-12",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function getCaseStudyForProject(title: string): CaseStudy | undefined {
  const norm = title.trim().toLowerCase();
  return CASE_STUDIES.find((c) => c.projectTitle.toLowerCase() === norm);
}
