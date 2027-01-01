import type { Metadata } from "next";
import { MarkdownDocument } from "@/components/content/MarkdownDocument";
import { getSiteDocument } from "@/lib/siteDocuments";

const omniboticsPrivacyDocument = getSiteDocument("omniboticsPrivacy");

export const metadata: Metadata = {
  title: omniboticsPrivacyDocument.title,
  description: omniboticsPrivacyDocument.description,
};

export default function OmniboticsPrivacyPage() {
  return <MarkdownDocument {...omniboticsPrivacyDocument} />;
}
