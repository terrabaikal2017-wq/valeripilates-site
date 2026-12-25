import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDoc from "@/components/LegalDoc";
import { getLegal } from "@/data";

export const metadata: Metadata = pageMetadata("/terms");

export default async function TermsPage() {
  const doc = await getLegal("terms");
  return (
    <LegalDoc
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
      lastUpdated={doc.lastUpdated}
      legalName={doc.legalName}
      isDraft={doc.isDraft}
      draftNote={doc.draftNote}
    />
  );
}
