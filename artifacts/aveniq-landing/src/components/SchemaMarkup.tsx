import { useEffect } from "react";
import { recordSsrSchemas } from "@/lib/ssr-head";

export interface SchemaMarkupProps {
  schema: Record<string, any> | Array<Record<string, any>>;
}

export default function SchemaMarkup({ schema }: SchemaMarkupProps) {
  if (typeof window === "undefined") {
    recordSsrSchemas(schema);
  }

  useEffect(() => {
    const scriptId = "json-ld-schema-script";
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!scriptElement) {
      scriptElement = document.createElement("script");
      scriptElement.id = scriptId;
      scriptElement.type = "application/ld+json";
      document.head.appendChild(scriptElement);
    }

    scriptElement.textContent = JSON.stringify(schema, null, 2);

    return () => {
      if (scriptElement && scriptElement.parentNode) {
        scriptElement.parentNode.removeChild(scriptElement);
      }
    };
  }, [schema]);

  return null;
}

export const ORG_ID = "https://www.theaveniq.site/#organization";
export const WEBSITE_ID = "https://www.theaveniq.site/#website";
export const orgRef = { "@id": ORG_ID };
export const websiteRef = { "@id": WEBSITE_ID };

// Canonical Organization node shared across every spoke page
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  "name": "Aveniq",
  "url": "https://www.theaveniq.site",
  "logo": "https://www.theaveniq.site/logo.png",
  "description": "Software engineering agency in Kolkata, India specializing in custom multi-tenant SaaS platforms, enterprise AI agents, RAG pipelines, Model Context Protocol (MCP) systems, and Aveniq QR Menu.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "52 - Nabanagar, M.A Sarani, Birati",
    "addressLocality": "Kolkata",
    "addressCountry": "IN"
  },
  "knowsAbout": [
    "Custom SaaS Development",
    "Multi-Tenant PostgreSQL & Row-Level Security",
    "AI Agents & Workflow Automation",
    "Retrieval-Augmented Generation (RAG)",
    "Model Context Protocol (MCP)",
    "Hospitality QR Ordering & Billing Systems"
  ],
  "sameAs": [
    "https://github.com/aveniq",
    "https://linkedin.com/company/aveniq",
    "https://www.instagram.com/aveniq_solutions/"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "email": "hello@theaveniq.site",
    "url": "https://www.theaveniq.site/contact"
  }
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  "name": "Aveniq",
  "url": "https://www.theaveniq.site/",
  "publisher": orgRef
};
