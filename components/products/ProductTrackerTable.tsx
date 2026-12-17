"use client";

import { useMemo, useState } from "react";
import {
  filterProductTrackerEntries,
  productTrackerEntries,
  productTrackerGroups,
  type ProductTrackerGroup,
  type ProductTrackerLink,
} from "@/lib/productTracker";
import styles from "./ProductTracker.module.css";

function TrackerLink({ link }: { link: ProductTrackerLink }) {
  const external = link.url.startsWith("https://");
  return (
    <a href={link.url} {...(external ? { rel: "noopener noreferrer" } : {})}>
      {link.label}
    </a>
  );
}

function formatVerified(isoDate: string) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function ProductTrackerTable() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<ProductTrackerGroup | "all">("all");
  const entries = useMemo(
    () => filterProductTrackerEntries(productTrackerEntries, query, group),
    [query, group],
  );
  const isFiltered = query.trim() !== "" || group !== "all";

  return (
    <div>
      <div className={styles.controls}>
        <div className={styles.control}>
          <label htmlFor="product-tracker-search">Search the catalogue</label>
          <input
            id="product-tracker-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Product, platform, or kind of work"
            autoComplete="off"
          />
        </div>
        <div className={styles.control}>
          <label htmlFor="product-tracker-group">Show</label>
          <select
            id="product-tracker-group"
            value={group}
            onChange={(event) => setGroup(event.target.value as ProductTrackerGroup | "all")}
          >
            <option value="all">Everything</option>
            {productTrackerGroups.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        {isFiltered ? (
          <button
            type="button"
            className={styles.clear}
            onClick={() => {
              setQuery("");
              setGroup("all");
            }}
          >
            Clear
          </button>
        ) : null}
      </div>

      <p className={styles.count} aria-live="polite">
        {entries.length} of {productTrackerEntries.length} shown
      </p>

      <div
        className={styles.tableRegion}
        role="region"
        aria-label="TeamBotics product catalogue table"
        tabIndex={0}
      >
        <table className={styles.table}>
          <caption className="sr-only">
            TeamBotics products, tools, protocols, prototypes, guides, and documentation that are
            already public, with their status and public links.
          </caption>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">What it is</th>
              <th scope="col">Status</th>
              <th scope="col">Type</th>
              <th scope="col">Platforms</th>
              <th scope="col">Access / download</th>
              <th scope="col">Source or docs</th>
              <th scope="col">Version or licence</th>
              <th scope="col">Last verified</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.slug}>
                <th scope="row" className={styles.productName}>
                  {entry.name}
                </th>
                <td className={styles.description}>{entry.description}</td>
                <td>
                  <span className={styles.statusTag}>{entry.status}</span>
                </td>
                <td>{entry.type}</td>
                <td>{entry.platforms.join(", ")}</td>
                <td>
                  {entry.access.length > 0 ? (
                    <ul className={styles.links}>
                      {entry.access.map((link) => (
                        <li key={link.url}>
                          <TrackerLink link={link} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <><span aria-hidden="true">—</span><span className="sr-only">None listed</span></>
                  )}
                </td>
                <td>
                  {entry.sourceOrDocs ? (
                    <TrackerLink link={entry.sourceOrDocs} />
                  ) : (
                    <><span aria-hidden="true">—</span><span className="sr-only">None listed</span></>
                  )}
                </td>
                <td>{entry.versionLicence ?? <><span aria-hidden="true">—</span><span className="sr-only">None listed</span></>}</td>
                <td className={styles.verified}>
                  <time dateTime={entry.lastVerified}>{formatVerified(entry.lastVerified)}</time>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {entries.length === 0 ? (
          <p className={styles.empty}>Nothing in the catalogue matches that search.</p>
        ) : null}
      </div>
    </div>
  );
}
