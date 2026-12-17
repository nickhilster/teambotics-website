import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProductTrackerTable } from "@/components/products/ProductTrackerTable";
import styles from "@/components/products/ProductTracker.module.css";
import { siteConfig } from "@/lib/config";
import { productTrackerEntries } from "@/lib/productTracker";

const description =
  "The public TeamBotics catalogue: products, tools, protocols, prototypes, guides, and documentation that are already out there, with honest status and public links. No roadmap.";

export const metadata: Metadata = {
  title: "Product Tracker",
  description,
  alternates: { canonical: `${siteConfig.url}/product-tracker` },
  openGraph: {
    title: "Product Tracker | Teambotics",
    description,
    url: `${siteConfig.url}/product-tracker`,
    siteName: "Teambotics",
    locale: "en_CA",
    type: "website",
  },
};

export default function ProductTrackerPage() {
  return (
    <div className={`${styles.page} editorial-page`}>
      <section className={styles.hero} aria-labelledby="product-tracker-heading">
        <Container>
          <p className={styles.eyebrow}>TeamBotics catalogue · {productTrackerEntries.length} entries</p>
          <h1 id="product-tracker-heading">What is already out there.</h1>
          <p className={styles.lede}>
            The public catalogue of TeamBotics products, tools, protocols, prototypes,
            guides, and documentation that are already out there — no matter how small. There is no roadmap here and nothing is promised. The status in each row
            says what is true now, and the links go only to public places.
          </p>
        </Container>
      </section>

      <section className={styles.catalogue} aria-labelledby="product-tracker-table-heading">
        <Container>
          <h2 id="product-tracker-table-heading" className="sr-only">
            Product catalogue
          </h2>
          <ProductTrackerTable />
          <div className={styles.notes}>
            <p>
              <strong>How to read the status.</strong> Live and available means there is a public door
              today: a site, a listing, a download, or the access route named in the row. Beta and early access means it is public and still being worked
              on. A prototype is labelled a prototype, documentation is labelled documentation,
              and work in development is here only when it is already public.
            </p>
            <p>
              <strong>Downloads are listed only where they are public.</strong> If a row links
              to a product site instead of a file, that site is the honest public door today.
              Each row carries the date its links and status were last checked.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
