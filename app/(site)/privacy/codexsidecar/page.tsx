import type { Metadata } from "next";
import { MarkdownDocument } from "@/components/content/MarkdownDocument";
import { getSiteDocument } from "@/lib/siteDocuments";

const codexSidecarPrivacyDocument = getSiteDocument("codexsidecarPrivacy");

export const metadata: Metadata = {
  title: codexSidecarPrivacyDocument.title,
  description: codexSidecarPrivacyDocument.description,
};

export default function CodexSidecarPrivacyPage() {
  return <MarkdownDocument {...codexSidecarPrivacyDocument} />;
}
