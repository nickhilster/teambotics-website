import type { Metadata } from "next";
import Image from "next/image";
import LogoHero from "./LogoHero";
import styles from "./page.module.css";

const pageUrl = "https://omnibotics.teambotics.app/";
const forkUrl = "https://github.com/nickhilster/omnilogue";
const upstreamUrl = "https://github.com/jhlee0409/omnilogue";

export const metadata: Metadata = {
  title: "Omnibotics — Every agent session you own. One console.",
  description:
    "Omnibotics gathers the sessions from all your AI coding tools into one local console — to find them, read them, hand them off between tools, and clean them up safely. A TeamBotics fork of Omnilogue (MIT).",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Omnibotics — Every agent session you own. One console.",
    description:
      "One console for the human over every local AI agent session. Local-first, read-only, and built so cleanup can never hurt you.",
    url: pageUrl,
    siteName: "Omnibotics",
    type: "website",
    images: [{ url: "/omnibotics/logo.png", alt: "The Omnibotics logo — concentric yellow rings" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omnibotics — Every agent session you own. One console.",
    description:
      "One console for the human over every local AI agent session. Local-first, read-only, and built so cleanup can never hurt you.",
    images: ["/omnibotics/logo.png"],
  },
};

const features = [
  {
    tag: "Library",
    title: "All your sessions, one library",
    body: "Omnibotics reads the local session stores of 35 AI coding tools — Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode, Hermes and many more — and presents them in one place. Browse by project or provider, and search across everything you have ever run.",
  },
  {
    tag: "Providers",
    title: "Providers at a glance",
    body: "The Providers surface shows which tools are installed, which were detected on your machine, and how many sessions each one holds — with a plain-language legend, so the state of your whole setup is readable at a glance.",
  },
  {
    tag: "Split view",
    title: "Side by side",
    body: "Open up to three sessions in split panes, each with its own place in the tab bar. Read one conversation while you follow another, without losing where you were in either.",
  },
  {
    tag: "Handoff",
    title: "Hand a session to another tool",
    body: "Move work between tools as a tidy package: a deterministic brief, the full transcript, and a machine-readable manifest. Credentials are redacted before anything is packaged, and you preview and approve the exact contents before it is delivered — by clipboard, as files, or launched straight into the target tool.",
  },
  {
    tag: "Agent pane",
    title: "Drive an agent, with the brakes on",
    body: "Start and steer a Codex session from inside Omnibotics, through a permission layer. File changes ask once — Allow once, or Decline. There is no \u201Calways allow\u201D. Shell commands are never silently approved, and every decision is receipted.",
  },
  {
    tag: "Resume",
    title: "Pick up where you left off",
    body: "Reopen a session in its own tool with its native resume command, exactly as the tool itself would. Omnibotics never writes into another tool's session store to do it.",
  },
];

const safetyRows = [
  {
    label: "Read-only",
    title: "Your tools' files are never touched",
    body: "Provider session stores are opened read-only. Browsing, searching and handing off cannot modify the history your other tools depend on.",
  },
  {
    label: "Archive",
    title: "Set aside, not thrown away",
    body: "Archiving moves a session into the provider's own archive and marks it archived in Omnibotics, so the working space stays clean and nothing is lost. For tools without an archive of their own, archiving simply hides the session from your sidebar.",
  },
  {
    label: "Recently deleted",
    title: "Deletes you can undo",
    body: "Deleting a session moves it to Recently deleted first — a holding area with a receipt for everything in it. Restoring is verified against the recorded digest before a single byte goes back, and permanent deletion is a separate, deliberate step.",
  },
  {
    label: "Receipts",
    title: "A record of every action",
    body: "Cleanup and permission decisions are catalogued with digests and outcomes — never session contents — so you can always see what the app did, and prove it.",
  },
];

const downloads = [
  { os: "Windows", detail: "Windows 10 and 11 · x64 installer" },
  { os: "macOS", detail: "Apple silicon and Intel" },
  { os: "Linux", detail: "x86-64 · .deb and AppImage" },
];

export default function OmniboticsPage() {
  return (
    <main className={styles.site} id="top">
      <header className={styles.header}>
        <div className={styles.brand}>
          <Image src="/omnibotics/logo.png" alt="" width={34} height={34} className={styles.brandMark} />
          <span className={styles.brandText}>
            <a href="#top" aria-label="Omnibotics home">
              Omnibotics
            </a>
            <span className={styles.brandSub}>
              fork of{" "}
              <a href={upstreamUrl} target="_blank" rel="noreferrer">
                Omnilogue
              </a>
            </span>
          </span>
        </div>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#console">The console</a>
          <a href="#features">Features</a>
          <a href="#safety">Safety</a>
          <a href="#source">Source</a>
          <a className={styles.navCta} href="#download">
            Download <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>A TeamBotics product · Desktop · Windows, macOS &amp; Linux</p>
              <h1>Every agent session you own. One console.</h1>
              <p className={styles.lede}>
                Your AI coding tools each keep their own history, in their own place, in their own
                format. Omnibotics gathers all of it into one calm console — so you can find a
                session, read it, hand it to another tool, and clean up safely.
              </p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#download">
                  Get Omnibotics <span aria-hidden="true">↓</span>
                </a>
                <a className={styles.secondary} href={forkUrl} target="_blank" rel="noreferrer">
                  View the source <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className={styles.heroNote}>
                Local-first: your session history stays on your machine. Nothing is uploaded, and
                there is no Omnibotics account.
              </p>
            </div>
            <figure className={styles.heroArt}>
              <LogoHero />
              <figcaption>
                The Omnibotics mark, drawn in code — the same concentric rings as the app icon,
                alive. Move your pointer over it.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.section} id="console">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>01 · The console</p>
            <h2>Built for the human in the loop.</h2>
            <p>
              Agents do the typing now. What stays human is the overview: knowing what ran, where,
              and what it changed. Omnibotics is the sidecar for that job — one window over every
              tool you use, instead of a dozen histories you have to remember separately.
            </p>
          </div>
          <ul className={styles.flow}>
            <li>
              <span>Find</span>
              <p>Search every session, across every tool, from one search box.</p>
            </li>
            <li>
              <span>Read</span>
              <p>Follow a conversation, its branches, tool calls and file edits.</p>
            </li>
            <li>
              <span>Compare</span>
              <p>Open sessions side by side in split view.</p>
            </li>
            <li>
              <span>Hand off</span>
              <p>Package a session and continue it in a different tool.</p>
            </li>
            <li>
              <span>Direct</span>
              <p>Drive an agent from the pane, approving each action once.</p>
            </li>
            <li>
              <span>Clean up</span>
              <p>Archive or delete with a safety net under every action.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section} id="features">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>02 · Features</p>
            <h2>What the MVP does today.</h2>
            <p>
              Omnibotics is in active development and daily use. These are the capabilities in the
              current build — no roadmap promises dressed up as features.
            </p>
          </div>
          <div className={styles.grid}>
            {features.map((f) => (
              <article className={styles.card} key={f.title}>
                <span className={styles.tag}>{f.tag}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.proof}`} id="safety">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>03 · Safety model</p>
            <h2>Cleanup that can&rsquo;t hurt you.</h2>
            <p>
              A console that can delete your history has to be more careful than the tools that
              wrote it. Omnibotics is built around one rule: nothing irreversible happens by
              accident, and everything the app does leaves a receipt.
            </p>
          </div>
          {safetyRows.map((row) => (
            <div className={styles.row} key={row.label}>
              <span>{row.label}</span>
              <div>
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="download">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>04 · Download</p>
            <h2>Coming soon.</h2>
            <p>
              Omnibotics is in private testing. Public installers will appear here when the first
              public build ships — the buttons below are placeholders until then. The source is
              already public, so you can build it yourself today.
            </p>
          </div>
          <div className={styles.grid}>
            {downloads.map((d) => (
              <article className={styles.card} key={d.os}>
                <span className={styles.tag}>{d.os}</span>
                <h3>{d.os}</h3>
                <p>{d.detail}</p>
                <span className={styles.downloadButton} aria-disabled="true">
                  Coming soon
                </span>
              </article>
            ))}
          </div>
          <p className={styles.methodNote}>
            Prefer to build from source?{" "}
            <a href={forkUrl} target="_blank" rel="noreferrer">
              The Omnibotics repository on GitHub <span aria-hidden="true">↗</span>
            </a>{" "}
            has everything you need.
          </p>
        </div>
      </section>

      <section className={styles.section} id="source">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>05 · Open source</p>
            <h2>A fork, with the credit kept.</h2>
            <p>
              Omnibotics is a TeamBotics fork of{" "}
              <a href={upstreamUrl} target="_blank" rel="noreferrer">
                Omnilogue
              </a>{" "}
              by jhlee0409, and is distributed under the same{" "}
              <a href={`${forkUrl}/blob/main/LICENSE`} target="_blank" rel="noreferrer">
                MIT License
              </a>
              . The upstream copyright and license terms are retained in full, and improvements
              that belong upstream are contributed back.
            </p>
          </div>
          <div className={styles.credibility}>
            <p className={styles.eyebrow}>The short version</p>
            <p>
              Omnibotics adds the human layer — providers at a glance, split view, cross-tool
              handoff, the permissioned agent pane, and the Archive / Recently deleted safety
              model — on top of Omnilogue&rsquo;s proven session-reading core.
            </p>
            <p>
              Questions and feedback:{" "}
              <a href="mailto:teambotics@gmail.com">teambotics@gmail.com</a>. Issues and source:{" "}
              <a href={forkUrl} target="_blank" rel="noreferrer">
                github.com/nickhilster/omnilogue
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p>
            <strong>Omnibotics</strong> — a{" "}
            <a href="https://teambotics.app" target="_blank" rel="noreferrer">
              TeamBotics
            </a>{" "}
            product. Fork of{" "}
            <a href={upstreamUrl} target="_blank" rel="noreferrer">
              Omnilogue
            </a>{" "}
            (MIT). The mark on this page is drawn in code, live, the way the product reads your
            sessions: carefully, and without changing a thing.
          </p>
        </div>
      </footer>
    </main>
  );
}
