import { useEffect } from "react";
import type { ServiceConfig } from "@/data/serviceData";
import { getServiceLLMO } from "@/data/serviceData";
import { CANONICAL_ORIGIN, recordSsrMeta, recordSsrSchemas, toCanonicalOrigin } from "@/lib/ssr-head";
import { organizationSchema, orgRef, websiteRef } from "@/components/SchemaMarkup";

interface SEOHeadProps {
  service: ServiceConfig;
}

function buildServiceSchemas(service: ServiceConfig, canonicalUrl: string) {
  const { seo, faqs, schemaService } = service;
  const llmo = getServiceLLMO(service);
  const siteUrl = CANONICAL_ORIGIN;

  const orgSchema = organizationSchema;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: schemaService.name,
    description: schemaService.description,
    serviceType: schemaService.serviceType,
    provider: orgRef,
    isPartOf: websiteRef,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    url: canonicalUrl,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: schemaService.name,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/#services` },
      { "@type": "ListItem", position: 3, name: schemaService.name, item: canonicalUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    isPartOf: websiteRef,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const techArticleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${canonicalUrl}#article`,
    headline: seo.title,
    description: seo.description,
    abstract: llmo.quickAnswer,
    articleBody: llmo.synthesis100,
    author: orgRef,
    publisher: orgRef,
    isPartOf: websiteRef,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    url: canonicalUrl,
    about: llmo.entities.map((e) => ({ "@type": "Thing", name: e.name, description: e.definition })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${canonicalUrl}#howto`,
    name: `How to Implement ${schemaService.name}`,
    description: llmo.executiveSummary,
    isPartOf: websiteRef,
    step: llmo.implementationSteps.map((stepText, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: `Step ${idx + 1}`,
      text: stepText,
    })),
  };

  const definedTermSetSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${canonicalUrl}#lexicon`,
    name: `${schemaService.name} Technical Lexicon`,
    isPartOf: websiteRef,
    definedTerm: llmo.entities.map((e) => ({
      "@type": "DefinedTerm",
      name: e.name,
      description: e.definition,
      termCode: e.name.toLowerCase().replace(/\s+/g, "-"),
    })),
  };

  return {
    orgSchema,
    serviceSchema,
    breadcrumbSchema,
    faqSchema,
    techArticleSchema,
    howToSchema,
    definedTermSetSchema,
  };
}

/**
 * SEOHead — injects all SEO meta tags + JSON-LD schemas into document.head
 * via useEffect on the client, and records them during SSR prerendering.
 */
export function SEOHead({ service }: SEOHeadProps) {
  const { seo } = service;
  const canonicalUrl = toCanonicalOrigin(seo.canonical);
  const ogImageUrl = toCanonicalOrigin(seo.ogImage);

  if (typeof window === "undefined") {
    const schemas = buildServiceSchemas(service, canonicalUrl);
    recordSsrMeta({
      title: seo.title,
      description: seo.description,
      canonical: canonicalUrl,
      ogType: "website",
      ogImage: ogImageUrl,
      robots: "index, follow",
    });
    recordSsrSchemas(
      [
        schemas.orgSchema,
        schemas.serviceSchema,
        schemas.breadcrumbSchema,
        schemas.faqSchema,
        schemas.techArticleSchema,
        schemas.howToSchema,
        schemas.definedTermSetSchema,
      ].filter(Boolean) as Array<Record<string, unknown>>
    );
  }

  useEffect(() => {
    const schemas = buildServiceSchemas(service, canonicalUrl);

    // ── Helpers ──────────────────────────────────────────────────────────────

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr.split("=")[0], attr.split("=")[1]);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    const setLink = (rel: string, href: string) => {
      let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.rel = rel;
        document.head.appendChild(el);
      }
      el.href = href;
    };

    const injectScript = (id: string, content: string) => {
      const existing = document.getElementById(id);
      if (existing) existing.remove();
      const script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      script.text = content;
      document.head.appendChild(script);
    };

    // ── Title ─────────────────────────────────────────────────────────────────
    document.title = seo.title;

    // ── Meta description ──────────────────────────────────────────────────────
    setMeta('meta[name="description"]', 'name=description', seo.description);
    setMeta('meta[name="robots"]', 'name=robots', 'index, follow');

    // ── Canonical ─────────────────────────────────────────────────────────────
    setLink("canonical", canonicalUrl);

    // ── Open Graph ────────────────────────────────────────────────────────────
    setMeta('meta[property="og:type"]', 'property=og:type', 'website');
    setMeta('meta[property="og:title"]', 'property=og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property=og:description', seo.description);
    setMeta('meta[property="og:url"]', 'property=og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property=og:image', seo.ogImage);
    setMeta('meta[property="og:site_name"]', 'property=og:site_name', 'Aveniq');

    // ── Twitter Card ──────────────────────────────────────────────────────────
    setMeta('meta[name="twitter:card"]', 'name=twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name=twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name=twitter:description', seo.description);
    setMeta('meta[name="twitter:image"]', 'name=twitter:image', seo.ogImage);

    // Inject all schemas
    const {
      orgSchema,
      serviceSchema,
      breadcrumbSchema,
      faqSchema,
      techArticleSchema,
      howToSchema,
      definedTermSetSchema,
    } = schemas;

    injectScript("schema-org", JSON.stringify(orgSchema));
    injectScript("schema-service", JSON.stringify(serviceSchema));
    injectScript("schema-breadcrumb", JSON.stringify(breadcrumbSchema));
    injectScript("schema-faq", JSON.stringify(faqSchema));
    if (techArticleSchema) injectScript("schema-techarticle", JSON.stringify(techArticleSchema));
    if (howToSchema) injectScript("schema-howto", JSON.stringify(howToSchema));
    if (definedTermSetSchema) injectScript("schema-definedterms", JSON.stringify(definedTermSetSchema));

    // Cleanup on unmount
    return () => {
      document.title = "Aveniq — Premium Software Agency";
      [
        "schema-org",
        "schema-service",
        "schema-breadcrumb",
        "schema-faq",
        "schema-techarticle",
        "schema-howto",
        "schema-definedterms",
      ].forEach((id) => document.getElementById(id)?.remove());
    };
  }, [service]);

  return null;
}
