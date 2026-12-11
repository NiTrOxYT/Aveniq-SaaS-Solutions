import SchemaMarkup, { organizationSchema, websiteSchema, websiteRef } from "@/components/SchemaMarkup";

export interface ProofRow {
  metric: string;
  specification: string;
  detail: string;
}

export interface SemanticConcept {
  concept: string;
  meaning: string;
}

export interface SemanticAnswerBlocksProps {
  id?: string;
  sectionLabel: string;
  heading: string;
  directAnswerTitle: string;
  directAnswer: string;
  stepsTitle: string;
  steps: string[];
  tableTitle: string;
  tableCaption: string;
  tableHeaders: [string, string, string];
  tableRows: ProofRow[];
  semanticConcepts?: SemanticConcept[];
  semanticConceptsTitle?: string;
  theme?: "dark" | "light";
  includeSchema?: boolean;
  canonicalUrl?: string;
  extraSchemas?: Array<Record<string, unknown>>;
}

export default function SemanticAnswerBlocks({
  id = "answer-architecture",
  sectionLabel,
  heading,
  directAnswerTitle,
  directAnswer,
  stepsTitle,
  steps,
  tableTitle,
  tableCaption,
  tableHeaders,
  tableRows,
  semanticConcepts,
  semanticConceptsTitle = "Related Concepts & Use-Case Context",
  theme = "dark",
  includeSchema = false,
  canonicalUrl,
  extraSchemas = [],
}: SemanticAnswerBlocksProps) {
  const isLight = theme === "light";

  const schemas = includeSchema
    ? [
        organizationSchema,
        websiteSchema,
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          ...(canonicalUrl ? { "@id": `${canonicalUrl}#faq`, url: canonicalUrl } : {}),
          isPartOf: websiteRef,
          mainEntity: [
            {
              "@type": "Question",
              name: directAnswerTitle,
              acceptedAnswer: {
                "@type": "Answer",
                text: directAnswer,
              },
            },
          ],
        },
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          ...(canonicalUrl ? { "@id": `${canonicalUrl}#howto` } : {}),
          name: stepsTitle,
          description: directAnswer,
          isPartOf: websiteRef,
          step: steps.map((text, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            name: `Step ${idx + 1}`,
            text,
          })),
        },
        ...extraSchemas,
      ]
    : extraSchemas.length > 0
      ? extraSchemas
      : null;

  return (
    <section
      id={id}
      aria-label={heading}
      className={`py-20 sm:py-24 px-4 sm:px-6 relative z-10 border-t ${
        isLight
          ? "bg-[#F7F3EC] text-[#332A24] border-[#E4DBCF]"
          : "bg-[#050507] text-white border-white/[0.06]"
      }`}
    >
      {schemas && <SchemaMarkup schema={schemas} />}

      <div className="max-w-7xl mx-auto space-y-10">
        <div className="max-w-3xl">
          <span
            className={`text-[10px] font-mono tracking-[0.25em] uppercase block mb-2.5 ${
              isLight ? "text-[#9A6548]" : "text-[#9C89D9]"
            }`}
          >
            {sectionLabel}
          </span>
          <h2
            className={`text-3xl sm:text-4xl font-serif font-light tracking-tight leading-tight ${
              isLight ? "text-[#332A24]" : "text-white"
            }`}
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chunk 1: Direct Answer */}
          <article
            className={`lg:col-span-5 p-6 sm:p-8 rounded-2xl border ${
              isLight
                ? "bg-[#FFFDF8] border-[#E4DBCF]"
                : "bg-white/[0.02] border-white/[0.08]"
            }`}
          >
            <h3
              className={`text-lg font-medium mb-3 tracking-tight ${
                isLight ? "text-[#332A24]" : "text-white"
              }`}
            >
              {directAnswerTitle}
            </h3>
            <p
              className={`text-sm leading-relaxed font-light ${
                isLight ? "text-[#766A5F]" : "text-white/75"
              }`}
            >
              {directAnswer}
            </p>
          </article>

          {/* Chunk 2: Ordered Step List */}
          <article
            className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border ${
              isLight
                ? "bg-[#FFFDF8] border-[#E4DBCF]"
                : "bg-[#08080c] border-white/[0.08]"
            }`}
          >
            <h3
              className={`text-lg font-medium mb-5 tracking-tight ${
                isLight ? "text-[#332A24]" : "text-white"
              }`}
            >
              {stepsTitle}
            </h3>
            <ol className="space-y-3 list-none">
              {steps.map((step, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-3.5 text-sm leading-relaxed ${
                    isLight ? "text-[#332A24]" : "text-white/80"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 rounded-lg font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 border ${
                      isLight
                        ? "bg-[#F7F3EC] border-[#E4DBCF] text-[#9A6548]"
                        : "bg-[#6750A4]/20 border-[#9C89D9]/30 text-[#9C89D9]"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-light">{step}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>

        {/* Chunk 3: Proof & Specifications Table */}
        <div className="space-y-4">
          <h3
            className={`text-xl font-medium tracking-tight ${
              isLight ? "text-[#332A24]" : "text-white"
            }`}
          >
            {tableTitle}
          </h3>
          <div
            className={`overflow-x-auto rounded-2xl border ${
              isLight
                ? "bg-[#FFFDF8] border-[#E4DBCF]"
                : "bg-[#08080c] border-white/[0.08]"
            }`}
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <caption className="sr-only">{tableCaption}</caption>
              <thead>
                <tr
                  className={`border-b ${
                    isLight
                      ? "bg-[#F7F3EC]/70 border-[#E4DBCF]"
                      : "bg-white/[0.02] border-white/[0.08]"
                  }`}
                >
                  {tableHeaders.map((header, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className={`p-4 font-mono text-xs uppercase tracking-wider ${
                        idx === tableHeaders.length - 1
                          ? isLight
                            ? "text-[#9A6548]"
                            : "text-[#9C89D9]"
                          : isLight
                            ? "text-[#766A5F]"
                            : "text-white/50"
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody
                className={`divide-y ${
                  isLight ? "divide-[#E4DBCF]/70" : "divide-white/[0.05]"
                }`}
              >
                {tableRows.map((row, idx) => (
                  <tr key={idx}>
                    <td
                      className={`p-4 font-medium ${
                        isLight ? "text-[#332A24]" : "text-white"
                      }`}
                    >
                      {row.metric}
                    </td>
                    <td
                      className={`p-4 font-mono text-xs sm:text-sm ${
                        isLight ? "text-[#9A6548]" : "text-[#9C89D9]"
                      }`}
                    >
                      {row.specification}
                    </td>
                    <td
                      className={`p-4 font-light ${
                        isLight ? "text-[#766A5F]" : "text-white/65"
                      }`}
                    >
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {semanticConcepts && semanticConcepts.length > 0 && (
          <div className="space-y-4">
            <h3
              className={`text-xl font-medium tracking-tight ${
                isLight ? "text-[#332A24]" : "text-white"
              }`}
            >
              {semanticConceptsTitle}
            </h3>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {semanticConcepts.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border ${
                    isLight
                      ? "bg-[#FFFDF8] border-[#E4DBCF]"
                      : "bg-white/[0.02] border-white/[0.08]"
                  }`}
                >
                  <dt
                    className={`text-sm font-medium mb-1.5 ${
                      isLight ? "text-[#332A24]" : "text-white"
                    }`}
                  >
                    {item.concept}
                  </dt>
                  <dd
                    className={`text-xs sm:text-sm font-light leading-relaxed ${
                      isLight ? "text-[#766A5F]" : "text-white/70"
                    }`}
                  >
                    {item.meaning}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
