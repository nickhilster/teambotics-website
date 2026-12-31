import type { Metadata } from "next";
import Link from "next/link";
import { CursorEmojis } from "./CursorEmojis";
import styles from "./page.module.css";

const repo = "https://github.com/nickhilster/AgentSurface";

export const metadata: Metadata = {
  title: { absolute: "Agent Surface — Teambotics" },
  description: "Agent Surface helps a coding agent adapt a website for trustworthy, site-native discovery and exact first-party links.",
  alternates: { canonical: "https://www.teambotics.app/agentsurface" },
  openGraph: {
    title: "Agent Surface — Teambotics",
    description: "Make your website easier for agents to use.",
    url: "https://www.teambotics.app/agentsurface",
  },
};

export default function AgentSurfacePage() {
  return (
    <div className={styles.desktop}>
      <div className={styles.window}>
        <div className={styles.titlebar}>
          <span className={styles.fileIcon} aria-hidden="true">▤</span>
          <span>agentsurface.txt</span>
          <span className={styles.windowControls} aria-hidden="true">─　□　×</span>
        </div>
        <nav className={styles.menu} aria-label="Document links">
          <a href={repo}>File</a>
          <a href={`${repo}/blob/main/AGENT_SURFACE.md`}>Edit</a>
          <a href="#process">View</a>
          <a href={`${repo}/blob/main/README.md`}>Help</a>
        </nav>
        <main className={styles.document}>
          <h1>Agent Surface</h1>
          <p className={styles.headline}>Make your website easier for agents to use.</p>
          <p className={styles.intro}>
            Agent Surface helps a coding agent inspect your website repository, find the public source of truth, and build a site-native way for other agents to discover the right item. Each result leads to its exact first-party page.
          </p>

          <section id="process" className={styles.section} aria-labelledby="process-heading">
            <h2 id="process-heading">Process</h2>
            <ol className={styles.steps}>
              <li><span>Inspect the repo</span><span aria-hidden="true">→</span><span>Find routes, data, and public boundaries.</span></li>
              <li><span>Find the source</span><span aria-hidden="true">→</span><span>Use the website&apos;s own content or catalog.</span></li>
              <li><span>Build discovery</span><span aria-hidden="true">→</span><span>Add a bounded, accessible page in the site.</span></li>
              <li><span>Validate links</span><span aria-hidden="true">→</span><span>Check facts and exact canonical destinations.</span></li>
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="status-heading">
            <h2 id="status-heading">Current status</h2>
            <p>Early open-source toolchain. The CLI supports inspection, generation, and validation; a coding agent still implements the tailored site changes.</p>
            <p>See the source repository for supported frameworks and current limits.</p>
          </section>

          <div className={styles.links}>
            <p><span>Source:</span> <a href={repo}>{repo}</a></p>
            <p><span>Guide:</span> <a href={`${repo}/blob/main/AGENT_SURFACE.md`}>Use Agent Surface in a website repo ↗</a></p>
          </div>

          <footer className={styles.footer}>
            <span>Agent Surface — by <Link href="/">Teambotics</Link></span>
            <span>teambotics.app/agentsurface</span>
          </footer>
        </main>
      </div>
      <CursorEmojis />
    </div>
  );
}
