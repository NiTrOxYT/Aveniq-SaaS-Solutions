import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/data/caseStudies";

export function Testimonials() {
  const liveProofs = CASE_STUDIES.slice(0, 4);

  return (
    <section
      aria-label="Verified Production Systems"
      className="py-24 px-4 sm:px-6 relative z-10 border-t border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#9C89D9] block mb-2">
              Verified Production Proof
            </span>
            <h2
              className="text-3xl md:text-5xl font-medium text-white tracking-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Shipped systems in live operation
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="text-xs font-semibold uppercase tracking-wider text-[#9C89D9] hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            All Case Studies <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveProofs.map((study) => (
            <article
              key={study.slug}
              className="p-7 rounded-2xl border border-white/[0.06] bg-[#09090b] flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#9C89D9]">
                    {study.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {study.proofRows[0]?.specification}
                  </span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">
                  {study.projectTitle}
                </h3>
                <p className="text-sm text-white/60 font-light leading-relaxed mb-4">
                  {study.summary}
                </p>
                <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.05] text-xs">
                  {study.proofRows.slice(1, 3).map((row) => (
                    <div key={row.metric}>
                      <dt className="text-white/40 font-mono text-[10px] uppercase">
                        {row.metric}
                      </dt>
                      <dd className="text-white font-mono mt-0.5">{row.specification}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.05]">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="text-xs font-semibold text-[#9C89D9] hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-white/45 hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    Live <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
