import { describe, expect, it } from "vitest";
import {
  filterProductTrackerEntries,
  productTrackerEntries,
  productTrackerGroups,
} from "@/lib/productTracker";

const banned = ["coming soon", "launching soon", "will be available", "private repository"];

describe("product tracker catalogue", () => {
  it("has unique, complete rows", () => {
    expect(productTrackerEntries.length).toBeGreaterThan(0);
    expect(new Set(productTrackerEntries.map((entry) => entry.slug)).size).toBe(
      productTrackerEntries.length,
    );
    expect(new Set(productTrackerEntries.map((entry) => entry.name)).size).toBe(
      productTrackerEntries.length,
    );
    const groups = new Set(productTrackerGroups.map((group) => group.value));
    for (const entry of productTrackerEntries) {
      expect(groups.has(entry.group)).toBe(true);
      expect(entry.description.length).toBeGreaterThan(20);
      expect(entry.status.length).toBeGreaterThan(0);
      expect(entry.type.length).toBeGreaterThan(0);
      expect(entry.platforms.length).toBeGreaterThan(0);
      expect(entry.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.access.length + (entry.sourceOrDocs ? 1 : 0)).toBeGreaterThan(0);
    }
  });

  it("links only to public https places", () => {
    for (const entry of productTrackerEntries) {
      const links = [...entry.access, ...(entry.sourceOrDocs ? [entry.sourceOrDocs] : [])];
      for (const link of links) {
        expect(link.label.length).toBeGreaterThan(0);
        expect(link.url).toMatch(/^https:\/\//);
      }
    }
  });

  it("carries no roadmap or private material", () => {
    const text = JSON.stringify(productTrackerEntries).toLowerCase();
    for (const term of banned) expect(text).not.toContain(term);
  });

  it("links Geek Doctor to its live Microsoft Store listing", () => {
    const geekDoctor = productTrackerEntries.find((entry) => entry.slug === "geek-doctor");
    expect(geekDoctor?.status).toBe("Available on Microsoft Store");
    expect(geekDoctor?.access.map((link) => link.url)).toContain(
      "https://apps.microsoft.com/detail/9npq1m2h90tw?hl=en-US&gl=US",
    );
    expect(JSON.stringify(geekDoctor).toLowerCase()).not.toContain("unsigned");
    expect(JSON.stringify(geekDoctor).toLowerCase()).not.toContain("by email");
  });

  it("filters by group and by every search word", () => {
    expect(filterProductTrackerEntries(productTrackerEntries, "", "all")).toEqual(
      productTrackerEntries,
    );
    const prototypes = filterProductTrackerEntries(productTrackerEntries, "", "prototype");
    expect(prototypes.length).toBeGreaterThan(0);
    expect(prototypes.every((entry) => entry.group === "prototype")).toBe(true);
    expect(
      filterProductTrackerEntries(productTrackerEntries, "windows markdown", "all").map(
        (entry) => entry.slug,
      ),
    ).toContain("mdownmanager");
    expect(filterProductTrackerEntries(productTrackerEntries, "no-such-product-xyz", "all")).toEqual([]);
  });
});
