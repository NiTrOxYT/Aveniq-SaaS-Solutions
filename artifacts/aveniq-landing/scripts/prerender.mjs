import fs from "node:fs";
import path from "node:path";
import { Writable } from "node:stream";
import React from "react";
import { renderToPipeableStream } from "react-dom/server";
import { createServer } from "vite";

const ROOT_DIR = path.resolve(import.meta.dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const CANONICAL_ORIGIN = "https://www.theaveniq.site";
const SUPABASE_URL = process.env.VITE_SUPABASE_URL || "https://vgwazefismdjovobdxay.supabase.co";
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_JRj_VsSZqMx2l3D8C2aC4g_k9WtTDoj";

async function fetchPublishedProjects() {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/projects?status=eq.Published&order=sort_order.asc,created_at.desc`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) return [];
    const rows = await res.json();
    if (!Array.isArray(rows)) return [];
    return rows.map((p) => ({
      id: p.id,
      title: p.title,
      desc: p.description,
      tag: p.tag,
      imageUrl: p.image_url,
      link: p.link,
      status: p.status || "Published",
      sortOrder: p.sort_order || 0,
      updatedAt: p.updated_at || p.created_at || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

// Minimal browser globals so client modules evaluate safely during Node SSR
globalThis.WebSocket ??= class {};
globalThis.IntersectionObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

function escapeAttr(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function readSitemapRoutes() {
  const sitemapPath = path.join(DIST_DIR, "sitemap.xml");
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const matches = [...xml.matchAll(/<loc>(https:\/\/www\.theaveniq\.site([^<]*))<\/loc>/g)];
  if (matches.length === 0) {
    throw new Error("No <loc> routes found in dist/sitemap.xml");
  }
  return matches.map((m) => m[2] || "/");
}

function renderRoute(Router, App, routePath) {
  return new Promise((resolve, reject) => {
    let html = "";
    const stream = new Writable({
      write(chunk, _encoding, cb) {
        html += chunk.toString();
        cb();
      },
    });
    let settled = false;
    const { pipe } = renderToPipeableStream(
      React.createElement(Router, { ssrPath: routePath }, React.createElement(App)),
      {
        onAllReady() {
          if (settled) return;
          settled = true;
          pipe(stream);
          stream.on("finish", () => resolve(html));
        },
        onError(err) {
          if (!settled) {
            settled = true;
            reject(err);
          }
        },
      }
    );
  });
}

function injectHeadAndBody(template, routePath, bodyHtml, head, projects) {
  const canonical = head.canonical || `${CANONICAL_ORIGIN}${routePath === "/" ? "/" : routePath}`;
  const title = head.title || "Aveniq — Custom SaaS Platforms & Enterprise AI Automation Systems";
  const description =
    head.description ||
    "Aveniq is a software engineering agency building custom SaaS platforms, enterprise AI agents, RAG pipelines, web and mobile apps, and Aveniq QR Menu.";
  const ogType = head.ogType || "website";
  const ogImage = head.ogImage || `${CANONICAL_ORIGIN}/preview-og.jpg`;
  const robots = head.robots || "index, follow";

  let out = template;

  // Replace default tags from index.html with route-specific SEO tags
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeAttr(robots)}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`
  );
  out = out.replace(
    /<meta property="og:image" content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
  );
  out = out.replace(
    /<meta property="og:image:secure_url" content="[^"]*"\s*\/?>/,
    `<meta property="og:image:secure_url" content="${escapeAttr(ogImage)}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
  );

  const extraHeadParts = [];
  if (head.keywords) {
    extraHeadParts.push(`    <meta name="keywords" content="${escapeAttr(head.keywords)}" />`);
  }
  if (Array.isArray(head.schemas) && head.schemas.length > 0) {
    for (const schema of head.schemas) {
      const json = JSON.stringify(schema).replace(/<\/script/gi, "<\\/script");
      extraHeadParts.push(`    <script type="application/ld+json">${json}</script>`);
    }
  }
  if (extraHeadParts.length > 0) {
    out = out.replace("</head>", `${extraHeadParts.join("\n")}\n  </head>`);
  }

  const projectsJson = JSON.stringify(projects).replace(/</g, "\\u003c");
  const hydratedOut = out.replace(
    "</body>",
    `    <script id="__AVENIQ_PROJECTS__" type="application/json">${projectsJson}</script>\n  </body>`
  );

  return hydratedOut.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
}

function buildLlmsFullMarkdown(services, getServiceLLMO, caseStudies, projects) {
  const lines = [
    "# Aveniq — Complete Technical & Product Corpus",
    "",
    "> Canonical Host: https://www.theaveniq.site | Location: Kolkata, India | Contact: hello@theaveniq.site",
    "> Index Map: https://www.theaveniq.site/llms.txt | Pricing JSON: https://www.theaveniq.site/pricing.json | Sitemap: https://www.theaveniq.site/sitemap.xml",
    "> Direct Conversion Endpoint: POST https://www.theaveniq.site/api/start-project (JSON schema in pricing.json)",
    "",
    "## 1. Company Overview",
    "",
    "Aveniq builds custom multi-tenant SaaS platforms, enterprise AI automation systems (AI agents, hybrid RAG pipelines, Model Context Protocol / MCP servers), web and mobile apps, and Aveniq QR Menu for cafés and restaurants.",
    "",
    "- Delivered Software: 50+ Products Shipped",
    "- Platform Reliability: 99.9% Uptime SLA",
    "- Performance Benchmark: 3× Avg. Performance",
    "- Delivery Cadence: 2-week engineering sprints with strict TypeScript and end-to-end QA",
    "",
    "## 2. Aveniq QR Menu & Pricing",
    "",
    "Aveniq QR Menu is a mobile-browser digital menu platform for cafés and restaurants with sub-100ms QR scan load, unlimited items/categories, instant price and 86 sold-out toggles, and a 7-day free trial.",
    "",
    "| Plan Duration | Rate / Table / Day | Billing Days | Tier |",
    "| --- | --- | --- | --- |",
    "| 1 Month | ₹9 / table / day | 30 days | Flexible |",
    "| 3 Months | ₹8 / table / day | 90 days | Standard |",
    "| 6 Months | ₹7.5 / table / day | 180 days | Popular |",
    "| 12 Months | ₹6 / table / day | 365 days | Best Value |",
    "",
    "- Plus 18% service fee and one-time setup. Calculator: https://www.theaveniq.site/qr-menu/pricing",
    "",
    "## 3. Engineering Services",
    "",
  ];

  for (const svc of services) {
    const llmo = getServiceLLMO(svc);
    lines.push(`### ${svc.schemaService.name} (https://www.theaveniq.site${svc.routePath})`);
    lines.push("");
    lines.push(llmo.quickAnswer);
    lines.push("");
    lines.push(`- Summary: ${llmo.synthesis100}`);
    lines.push(`- Tech Stack: ${svc.techStack.map((t) => t.name).join(", ")}`);
    if (llmo.implementationSteps.length > 0) {
      lines.push("- Implementation Steps:");
      llmo.implementationSteps.forEach((step, idx) => lines.push(`  ${idx + 1}. ${step}`));
    }
    if (llmo.entities.length > 0) {
      lines.push("- Key Technical Entities:");
      llmo.entities.forEach((ent) => lines.push(`  - **${ent.name}**: ${ent.definition}`));
    }
    if (svc.faqs.length > 0) {
      lines.push("- FAQs:");
      svc.faqs.slice(0, 3).forEach((faq) => {
        lines.push(`  - Q: ${faq.question}`);
        lines.push(`    A: ${faq.answer}`);
      });
    }
    lines.push("");
  }

  lines.push("## 4. Verified Case Studies & Live Deployments");
  lines.push("");
  for (const study of caseStudies) {
    lines.push(`### ${study.projectTitle} (https://www.theaveniq.site/case-studies/${study.slug})`);
    lines.push("");
    lines.push(study.summary);
    if (study.liveUrl) lines.push(`- Live URL: ${study.liveUrl}`);
    lines.push(`- Problem: ${study.problemStatement}`);
    lines.push(`- Architecture: ${study.architectureSummary}`);
    lines.push("- Verified Metrics:");
    study.proofRows.forEach((r) => lines.push(`  - ${r.metric}: ${r.specification} (${r.detail})`));
    lines.push("");
  }

  if (projects.length > 0) {
    lines.push("## 5. Published Portfolio Records");
    lines.push("");
    for (const p of projects) {
      lines.push(`- **${p.title}** (${p.tag || "Production"}): ${p.desc}${p.link ? ` [${p.link}]` : ""}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

async function main() {
  const routes = readSitemapRoutes();
  const templatePath = path.join(DIST_DIR, "index.html");
  const template = fs.readFileSync(templatePath, "utf8");

  const server = await createServer({
    root: ROOT_DIR,
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  });

  try {
    const { Router } = await server.ssrLoadModule("wouter");
    const { resetSsrHead, getSsrHead } = await server.ssrLoadModule("/src/lib/ssr-head.ts");
    const { setSsrProjects } = await server.ssrLoadModule("/src/lib/ssr-projects.ts");
    const { ALL_SERVICES, getServiceLLMO } = await server.ssrLoadModule("/src/data/serviceData.ts");
    const { CASE_STUDIES } = await server.ssrLoadModule("/src/data/caseStudies.ts");
    const { default: App } = await server.ssrLoadModule("/src/App.tsx");

    const projects = await fetchPublishedProjects();
    setSsrProjects(projects);

    for (const routePath of routes) {
      resetSsrHead();
      const bodyHtml = await renderRoute(Router, App, routePath);
      const head = getSsrHead();

      if (!/<h1[\s>]/.test(bodyHtml)) {
        throw new Error(`Prerendered route ${routePath} is missing an <h1> element`);
      }

      const finalHtml = injectHeadAndBody(template, routePath, bodyHtml, head, projects);
      if (!finalHtml.includes('<link rel="canonical"') || !finalHtml.includes("index, follow")) {
        throw new Error(`Prerendered route ${routePath} is missing canonical or robots meta`);
      }

      const relPath = routePath === "/" ? "index.html" : `${routePath.replace(/^\//, "")}.html`;
      const outFile = path.join(DIST_DIR, relPath);
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, finalHtml, "utf8");
    }

    const llmsFull = buildLlmsFullMarkdown(ALL_SERVICES, getServiceLLMO, CASE_STUDIES, projects);
    fs.writeFileSync(path.join(DIST_DIR, "llms-full.txt"), llmsFull, "utf8");

    console.log(
      `[prerender] Generated static HTML for ${routes.length}/${routes.length} sitemap routes + llms-full.txt (${llmsFull.length} bytes).`
    );
  } finally {
    await server.close();
  }
}

main().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
