import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SchemaMarkup, { organizationSchema, orgRef, websiteRef } from "@/components/SchemaMarkup";
import SemanticAnswerBlocks from "@/components/SemanticAnswerBlocks";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/caseStudies";

export default function CaseStudyPage() {
  const [, params] = useRoute("/case-studies/:slug");
  const slug = params?.slug || "";
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return (
      <div className="bg-black min-h-screen text-white flex flex-col justify-between">
        <SEOHead
          title="Case Studies | Aveniq Engineering Portfolio"
          description="Explore verified production case studies built by Aveniq across SaaS, hospitality ordering, CRM, and operations dashboards."
          canonical="https://www.theaveniq.site/portfolio"
        />
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 py-40 text-center space-y-6">
          <h1 className="font-serif text-4xl text-white">Case study not found</h1>
          <p className="text-white/60 text-sm">
            Explore our shipped production systems in the Aveniq portfolio.
          </p>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const canonicalUrl = `https://www.theaveniq.site/case-studies/${study.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${canonicalUrl}#article`,
    headline: study.headline,
    description: study.summary,
    url: canonicalUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    isPartOf: websiteRef,
    datePublished: study.measuredAt,
    dateModified: study.measuredAt,
    author: orgRef,
    publisher: orgRef,
    about: {
      "@type": "SoftwareApplication",
      name: study.projectTitle,
      applicationCategory: study.category,
      ...(study.liveUrl ? { url: study.liveUrl } : {}),
    },
  };

  return (
    <div className="bg-black min-h-screen text-white selection:bg-[#6750A4]">
      <SEOHead
        title={`${study.projectTitle} Case Study | Aveniq`}
        description={study.summary}
        canonical={canonicalUrl}
        ogType="article"
        keywords={`${study.projectTitle}, ${study.category}, Aveniq case study, software architecture`}
      />
      <SchemaMarkup schema={[organizationSchema, articleSchema]} />
      <Navbar />

      <main className="pt-32 sm:pt-40 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-12 space-y-6">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/50 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Portfolio Case Studies
          </Link>

          <div>
            <span className="inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-[#9C89D9] bg-[#6750A4]/20 border border-[#9C89D9]/30 px-3 py-1 rounded-full mb-4">
              {study.category} • Verified {study.measuredAt}
            </span>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight text-white mb-5 leading-[1.1]"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {study.headline}
            </h1>
            <p className="text-white/65 text-base sm:text-lg font-light leading-relaxed max-w-3xl">
              {study.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs hover:bg-white/90 transition-colors"
              >
                Visit Live System <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 hover:border-white/30 text-white text-xs font-medium transition-colors"
            >
              Build Something Similar
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <article className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
              <h2 className="text-base font-medium text-white mb-2">Problem Context</h2>
              <p className="text-sm text-white/65 font-light leading-relaxed">
                {study.problemStatement}
              </p>
            </article>
            <article className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
              <h2 className="text-base font-medium text-white mb-2">System Architecture</h2>
              <p className="text-sm text-white/65 font-light leading-relaxed">
                {study.architectureSummary}
              </p>
            </article>
          </div>
        </div>

        <SemanticAnswerBlocks
          id="case-study-proof"
          sectionLabel="Original Proof & Measurements"
          heading={`${study.projectTitle}: Architecture & Verified Metrics`}
          directAnswerTitle={`What Did Aveniq Build for ${study.projectTitle}?`}
          directAnswer={study.summary}
          stepsTitle="Engineering Delivery Steps"
          steps={study.steps}
          tableTitle="Verified Production Telemetry & Scope"
          tableCaption={`Measured endpoint telemetry and production scope for ${study.projectTitle}`}
          tableHeaders={study.proofHeaders}
          tableRows={study.proofRows}
          semanticConcepts={study.concepts}
          semanticConceptsTitle="Key Architectural Takeaways"
          includeSchema
          canonicalUrl={canonicalUrl}
        />

        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16">
          <h2 className="text-xl font-medium text-white mb-6">More Verified Case Studies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CASE_STUDIES.filter((c) => c.slug !== study.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/case-studies/${other.slug}`}
                className="p-5 rounded-2xl bg-[#08080a] border border-white/[0.08] hover:border-[#9C89D9]/40 transition-colors block"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#9C89D9] block mb-1">
                  {other.category}
                </span>
                <span className="text-base font-medium text-white block mb-1">
                  {other.projectTitle}
                </span>
                <span className="text-xs text-white/55 font-light line-clamp-2 block">
                  {other.summary}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
