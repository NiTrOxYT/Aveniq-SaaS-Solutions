import { useRoute, Link } from "wouter";
import ArticleTemplate, { type ArticleTemplateProps } from "@/components/ArticleTemplate";
import SEOHead from "@/components/SEOHead";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

const ARTICLES_BY_SLUG: Record<string, Omit<ArticleTemplateProps, "slug">> = {
  "vite-spa-edge-prerendering-cost-of-retrieval": {
    title: "Reducing Cost of Retrieval: Prerendering a Vite React SPA to Static Edge HTML",
    subtitle:
      "Production study on www.theaveniq.site comparing a 3,030-byte SPA shell against React 19 prerendering across Vercel clean URLs.",
    category: "Original Research",
    lastUpdated: "December 2026",
    readTime: "8 min read",
    version: "v1.0.0",
    executiveSummary:
      "Standard Vite React SPAs ship an empty <div id='root'></div> shell (~3 KB) and force search engines and AI crawlers to execute JavaScript before discovering headings, canonicals, or JSON-LD. Using React 19 renderToPipeableStream at build time on www.theaveniq.site converts every sitemap route into static edge HTML in ~5 seconds with zero extra runtime servers.",
    problemStatement:
      "Before prerendering, curl against https://www.theaveniq.site returned HTTP 200 in 0.324s with only 3,030 bytes of HTML and zero rendered headings or route-specific meta tags, while apex https://theaveniq.site issued a 308 redirect to www.theaveniq.site. Non-JS AI crawlers saw identical placeholder metadata on every route.",
    whenToUse: [
      "Marketing sites, SaaS landing pages, documentation, and case studies built on Vite + React that require zero-JS crawler visibility.",
      "Deployments on static edge CDNs (Vercel cleanUrls + trailingSlash: false) where zero-redirect 200 OK responses matter.",
      "Sites embedding structured JSON-LD (FAQPage, HowTo, TechArticle, DefinedTermSet) that bots inspect on first byte.",
    ],
    whenNotToUse: [
      "Authenticated operator dashboards (/admin) or private user workspaces that should stay excluded via robots.txt.",
      "Highly personalized per-user routes that cannot share a public static HTML response.",
    ],
    architectureOverview: `1. Canonical Host Alignment: Normalize sitemap.xml, robots.txt, and SEOHead canonicals to https://www.theaveniq.site to eliminate 308 redirect chains.
2. SSR Head Collector: Record <title>, meta descriptions, canonicals, and JSON-LD schemas synchronously when typeof window === "undefined".
3. Build-Time Prerenderer: Load dist/sitemap.xml, render each route via React 19 renderToPipeableStream + Wouter ssrPath, and embed Supabase published project JSON for zero-skeleton hydration.
4. Edge Delivery: Serve dist/<route>.html via Vercel cleanUrls: true and trailingSlash: false with immutable /assets/* caching.`,
    tradeOffHeaders: ["Client-Only Vite SPA", "Build-Time Prerendered Edge HTML"],
    tradeOffs: [
      {
        dimension: "Initial HTML Byte Size (/)",
        optionA: "3,030 bytes (empty #root shell)",
        optionB: "~82 KB+ full semantic HTML + JSON-LD",
        recommendation: "Prerendered HTML eliminates JS-render wait for bots",
      },
      {
        dimension: "Service Page Schema Visibility",
        optionA: "0 JSON-LD tags without JS execution",
        optionB: "7 JSON-LD blocks (Organization, Service, FAQ, HowTo, TechArticle, DefinedTermSet, Breadcrumb)",
        recommendation: "Prerendered HTML exposes full structured data on first byte",
      },
      {
        dimension: "Vercel Build Overhead",
        optionA: "Vite bundle only (~4.9s)",
        optionB: "Vite bundle + all sitemap routes (~5.0s–5.3s total)",
        recommendation: "Sub-second prerender pass gives high ROI for zero server cost",
      },
      {
        dimension: "Live Portfolio Freshness",
        optionA: "Client-only Supabase fetch (skeleton on initial load)",
        optionB: "Build-time Supabase snapshot + background client refresh",
        recommendation: "Embed build-time snapshot so 0 projects are missed by crawlers",
      },
    ],
    productionLessons: [
      "Never run Element.scrollIntoView() inside a child component's mount effect — on a long landing page with async project hydration, it hijacks window scroll position immediately on load.",
      "Always verify apex vs. www redirects with curl -sI before locking canonical URLs; submitting 308-redirecting apex URLs in sitemap.xml degrades Search Console indexation.",
      "Keep all entity tabs in the rendered DOM (such as RAG and RLS definitions) rather than unmounting inactive tabs so vector embedding pipelines index every technical concept.",
    ],
    codeExample: {
      language: "javascript",
      description: "Measured Live Endpoint Response Telemetry Across Aveniq Deployments (2026-12-12)",
      code: `// Measured via curl -sL against live production endpoints:
// https://www.theaveniq.site           -> HTTP 200 | TTFB: 0.324s (pre-deploy shell: 3,030 B)
// https://annex-consultancy.vercel.app -> HTTP 200 | TTFB: 0.335s (full HTML: 100,563 B)
// https://ird.theaveniq.site           -> HTTP 200 | TTFB: 0.557s
// https://cafe.annex-consultancy.com   -> HTTP 200 | TTFB: 0.656s
// https://menu.theaveniq.site          -> HTTP 200 | TTFB: 0.786s`,
    },
    faqs: [
      {
        question: "Does build-time prerendering break React interactivity or Supabase live updates?",
        answer:
          "No. Vite's client bundle mounts cleanly over the prerendered container using createRoot while reusing embedded initial project JSON and refreshing live records in the background.",
      },
      {
        question: "Why use cleanUrls with .html files instead of folder/index.html?",
        answer:
          "Writing dist/<route>.html alongside Vercel's cleanUrls: true and trailingSlash: false returns instant 200 OK on /about or /qr-menu without a 308 redirect to /about/.",
      },
    ],
    relatedLinks: [
      { title: "Aveniq Portfolio & Case Studies", description: "Inspect verified deployments and endpoint metrics.", href: "/portfolio", category: "Resource" },
      { title: "Engineering Standards", description: "TypeScript safety, build verification, and Core Web Vitals.", href: "/trust/engineering-standards", category: "Guide" },
      { title: "SaaS Development", description: "See how Aveniq builds production multi-tenant platforms.", href: "/saas-development", category: "Service" },
    ],
  },
  "single-agent-vs-multi-agent-architectures": {
    title: "Single-Agent vs Multi-Agent Systems: Architectural Trade-Offs & Production Benchmarks",
    subtitle:
      "Deep architectural comparison between monolithic AI agents and distributed multi-agent coordinator networks with memory persistence and tool calling benchmarks.",
    category: "AI Agents",
    executiveSummary:
      "Deciding between a single monolithic LLM agent and a distributed multi-agent system (e.g. LangGraph or AutoGen) is one of the most critical decisions in modern AI engineering. Single-agent setups offer lower latency and simpler state management, while multi-agent networks provide superior task breakdown, modular tool isolation, and fault tolerance at scale.",
    problemStatement:
      "As enterprise AI applications expand beyond basic text generation into complex workflow automation (e.g., automated code generation, customer support triage, or financial due diligence), single-prompt LLM agents suffer from context window saturation, tool hallucination, and unpredictable control flow. Engineering teams require deterministic execution guarantees without sacrificing LLM reasoning capability.",
    whenToUse: [
      "Complex workflows with distinct domain steps (e.g., Research -> Code -> Review -> Deploy).",
      "Strict tool security isolation (e.g., Financial DB agent separated from Email Sender agent).",
      "Long-running asynchronous background jobs requiring state checkpointing.",
    ],
    whenNotToUse: [
      "Single-turn Q&A or basic retrieval tasks (use RAG instead).",
      "Latency-sensitive synchronous APIs requiring sub-500ms response times.",
      "Budget-constrained applications where multi-agent token overhead is cost-prohibitive.",
    ],
    architectureOverview: `1. Coordinator Agent: Parses user intent and routes sub-tasks to specialized domain agents via structured JSON schema.
2. Worker Agents (Domain Experts): Executed in isolated sandboxes with restricted tool access (e.g., SQL Agent, Web Search Agent).
3. Shared State Memory: Persisted state machine using Redis for active session context and pgvector for long-term semantic retrieval.
4. Human-in-the-Loop (HITL): Checkpoint interrupts requiring human approval for high-risk tool execution (e.g., executing database writes or sending emails).`,
    tradeOffHeaders: ["Single-Agent Architecture", "Multi-Agent Coordinator Network"],
    tradeOffs: [
      { dimension: "Task Completion Accuracy", optionA: "65-75% on complex multi-step workflows", optionB: "88-95% via specialized worker isolation", recommendation: "Multi-Agent for multi-step tasks" },
      { dimension: "Token Cost Overhead", optionA: "Baseline (1x tokens)", optionB: "2.5x to 4x tokens due to inter-agent dialogue", recommendation: "Single-Agent for budget constraints" },
      { dimension: "End-to-End Latency", optionA: "Fast (1.2s - 3.5s)", optionB: "Slow (4.0s - 15.0s asynchronous execution)", recommendation: "Single-Agent for live user APIs" },
      { dimension: "Fault Isolation", optionA: "Poor (One error fails entire prompt loop)", optionB: "Excellent (Failed worker retried independently)", recommendation: "Multi-Agent for enterprise reliability" },
    ],
    productionLessons: [
      "Never allow worker agents unlimited tool retry loops; enforce max retry counters (e.g., max 3 attempts) with fallback escalation.",
      "Always pass explicit JSON Schema constraints to prevent LLMs from inventing non-existent tool arguments during tool call steps.",
      "Implement state checkpointing at every transition step so long-running multi-agent workflows can resume seamlessly after container restarts.",
    ],
    codeExample: {
      language: "python",
      description: "LangGraph State Machine Setup for Multi-Agent Supervision",
      code: `from langgraph.graph import StateGraph, END
from typing import TypedDict, Annotated
import operator

class AgentState(TypedDict):
    messages: Annotated[list, operator.add]
    next_step: str

def coordinator_node(state: AgentState):
    # Route intent to specific worker
    return {"next_step": "research_agent"}

workflow = StateGraph(AgentState)
workflow.add_node("coordinator", coordinator_node)
workflow.set_entry_point("coordinator")
app = workflow.compile()`,
    },
    faqs: [
      {
        question: "When should I choose LangGraph over CrewAI or AutoGen?",
        answer:
          "Choose LangGraph when you need deterministic control over state transitions, cyclic graph loops, and human-in-the-loop interruptions. Choose CrewAI for quick role-playing setups and AutoGen for conversational multi-agent research environments.",
      },
      {
        question: "How do you handle rate limits across multi-agent calls?",
        answer:
          "We implement centralized token bucket rate limiters and exponential backoff retry middleware with fallback model switching (e.g. falling back to Claude 3.5 Sonnet if GPT-4o encounters a rate limit).",
      },
    ],
    relatedLinks: [
      { title: "Public Engineering Docs", description: "Read specs for AI Agents and MCP integration.", href: "/docs", category: "Resource" },
      { title: "Architecture Blueprints", description: "Explore AI Agent system topology blueprints.", href: "/architecture", category: "Guide" },
      { title: "AI Development Services", description: "See how Aveniq builds enterprise multi-agent applications.", href: "/ai-automation-development", category: "Service" },
    ],
  },
};

export default function ArticleSlugPage() {
  const [, params] = useRoute("/articles/:slug");
  const slug = params?.slug || "";
  const article = ARTICLES_BY_SLUG[slug];

  if (!article) {
    return (
      <div className="bg-black min-h-screen text-white flex flex-col justify-between">
        <SEOHead
          title="Engineering Articles & Research | Aveniq"
          description="Browse published Aveniq engineering research, architecture guides, and production benchmarks."
          canonical="https://www.theaveniq.site/articles"
        />
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 py-40 text-center space-y-6">
          <h1 className="font-serif text-4xl text-white">Article in editorial queue</h1>
          <p className="text-white/60 text-sm">
            This research topic is scheduled in our editorial roadmap. Read our published deep dives below.
          </p>
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Browse Published Articles
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return <ArticleTemplate slug={slug} {...article} />;
}
