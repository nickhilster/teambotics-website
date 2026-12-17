/**
 * The public TeamBotics product catalogue: what is already out there.
 *
 * One typed source for /product-tracker. A row belongs here only when the
 * product, tool, protocol, prototype, guide, or documentation is already
 * public. Status describes what is true today, never a roadmap or promise.
 * Verify every link and claim against its primary source before changing a
 * row, and update `lastVerified` in the same edit.
 */

export type ProductTrackerGroup =
  | "live"
  | "beta"
  | "open"
  | "prototype"
  | "development"
  | "documentation";

export type ProductTrackerLink = {
  label: string;
  url: string;
};

export type ProductTrackerEntry = {
  slug: string;
  group: ProductTrackerGroup;
  name: string;
  description: string;
  status: string;
  type: string;
  platforms: string[];
  access: ProductTrackerLink[];
  sourceOrDocs: ProductTrackerLink | null;
  versionLicence: string | null;
  lastVerified: string;
};

export const productTrackerGroups: { value: ProductTrackerGroup; label: string }[] = [
  { value: "live", label: "Live and available" },
  { value: "beta", label: "Beta and early access" },
  { value: "open", label: "Protocols, methods and open source" },
  { value: "prototype", label: "Prototypes" },
  { value: "development", label: "In development" },
  { value: "documentation", label: "Documentation and guides" },
];

export const productTrackerEntries: ProductTrackerEntry[] = [
  {
    "slug": "ltb-buddy",
    "group": "beta",
    "name": "LTB Buddy",
    "description": "Guided Ontario tenant intake and filing support.",
    "status": "Public beta",
    "type": "Web app",
    "platforms": [
      "Web"
    ],
    "access": [
      {
        "label": "Open LTB Buddy",
        "url": "https://ltbbuddy.ca/"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "ryfine",
    "group": "live",
    "name": "RyFine",
    "description": "A portable instruction layer that carries your rules, examples, project memory and context into the next AI brief, with Backspace for over-long drafts.",
    "status": "Live",
    "type": "Web app",
    "platforms": [
      "Web"
    ],
    "access": [
      {
        "label": "Open RyFine",
        "url": "https://ryfine.app/"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "code2motion",
    "group": "beta",
    "name": "Code2Motion",
    "description": "A home for interactive scenes built from code — browse a curated catalogue of living, generative pieces and launch them full-screen.",
    "status": "Early access / beta",
    "type": "Web and desktop app",
    "platforms": [
      "Web",
      "Windows",
      "Linux"
    ],
    "access": [
      {
        "label": "Open Code2Motion",
        "url": "https://code2motion.app/"
      },
      {
        "label": "Microsoft Store (Windows)",
        "url": "https://apps.microsoft.com/detail/9pl3qcbclk0g?hl=en-US&gl=US"
      },
      {
        "label": "Beta downloads (Linux .deb is beta.2)",
        "url": "https://github.com/nickhilster/Code2Motion-Releases/releases/tag/v0.1.0-beta.9"
      }
    ],
    "sourceOrDocs": {
      "label": "Product page",
      "url": "https://www.teambotics.app/products/code2motion"
    },
    "versionLicence": "Prerelease v0.1.0-beta.9; Linux .deb beta.2",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "codexsidecar",
    "group": "live",
    "name": "CodexSidecar",
    "description": "A local companion for Codex that helps you find past sessions, see your local context, and review cleanup before anything changes.",
    "status": "Available",
    "type": "Desktop app",
    "platforms": [
      "Windows",
      "Linux (amd64)"
    ],
    "access": [
      {
        "label": "CodexSidecar site",
        "url": "https://codexsidecar.teambotics.app/"
      },
      {
        "label": "Microsoft Store (Windows)",
        "url": "https://apps.microsoft.com/detail/9N6CLCF1STVL"
      },
      {
        "label": "Linux .deb v0.1.0",
        "url": "https://github.com/Teambotics-Inc/codexsidecar-releases/releases/tag/v0.1.0"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": "Linux 0.1.0",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "geek-doctor",
    "group": "live",
    "name": "Geek Doctor",
    "description": "A free Windows companion that examines your computer, explains what it finds in plain words, and acts only with your permission.",
    "status": "Available on Microsoft Store",
    "type": "Desktop app",
    "platforms": [
      "Windows 10 17763+"
    ],
    "access": [
      {
        "label": "Geek Doctor site",
        "url": "https://geekdoctor.teambotics.app"
      },
      {
        "label": "Microsoft Store (Windows)",
        "url": "https://apps.microsoft.com/detail/9npq1m2h90tw?hl=en-US&gl=US"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": "0.2.1 (Store What's new) · Free",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "mdownmanager",
    "group": "live",
    "name": "MDownManager",
    "description": "A local-first knowledge layer that indexes a Markdown folder for keyword and semantic search, summaries, and a security scanner.",
    "status": "Available",
    "type": "Desktop app",
    "platforms": [
      "Windows"
    ],
    "access": [
      {
        "label": "MDownManager site",
        "url": "https://mdownmanager.com"
      },
      {
        "label": "Windows MSI v0.3.2",
        "url": "https://github.com/nickhilster/MDownManager-releases/releases/tag/v0.3.2"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": "Public release v0.3.2",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "redactorbuddy",
    "group": "beta",
    "name": "RedactorBuddy",
    "description": "Removes personal information from financial documents in three local passes, with fail-closed export and a local audit ledger.",
    "status": "Early access",
    "type": "Desktop app",
    "platforms": [
      "Windows"
    ],
    "access": [
      {
        "label": "RedactorBuddy site",
        "url": "https://redactorbuddy.com"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "dyknow",
    "group": "development",
    "name": "DyKnow",
    "description": "Source-aligned knowledge maintenance: scan sources, detect drift, draft updates for human review, and publish with an audit trail.",
    "status": "Publicly in development (pre-1.0)",
    "type": "CLI and MCP server",
    "platforms": [
      "Local / repo-native"
    ],
    "access": [
      {
        "label": "DyKnow page",
        "url": "https://teambotics.app/dyknow"
      }
    ],
    "sourceOrDocs": {
      "label": "Source (install from source)",
      "url": "https://github.com/nickhilster/DyKnow"
    },
    "versionLicence": "Pre-1.0 · MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "claim-checker",
    "group": "open",
    "name": "Claim Checker",
    "description": "An open, auditable method for verifying public claims against documented evidence, usable by anyone with an AI agent.",
    "status": "Open method",
    "type": "Protocol / method",
    "platforms": [
      "Any AI agent"
    ],
    "access": [],
    "sourceOrDocs": {
      "label": "Method repository",
      "url": "https://github.com/Teambotics-Inc/claim-checker"
    },
    "versionLicence": "standard-v1.1 · MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "storyteller",
    "group": "open",
    "name": "StoryTeller",
    "description": "Point an AI agent at a subject and get an explorable, cited story as one self-contained HTML file.",
    "status": "Open source",
    "type": "Toolkit / agent playbook",
    "platforms": [
      "Node; offline HTML output"
    ],
    "access": [
      {
        "label": "StoryTeller site",
        "url": "https://storyteller.teambotics.app"
      }
    ],
    "sourceOrDocs": {
      "label": "Source",
      "url": "https://github.com/Teambotics-Inc/StoryTeller"
    },
    "versionLicence": "v1.0.0 · MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "recruiterbuddy",
    "group": "open",
    "name": "RecruiterBuddy",
    "description": "An open, agent-agnostic candidate research protocol with an evidence ledger and gap questions — no score, ranking, or automated rejection.",
    "status": "Open protocol",
    "type": "Protocol",
    "platforms": [
      "Any AI agent; nothing to install"
    ],
    "access": [
      {
        "label": "RecruiterBuddy page",
        "url": "https://www.teambotics.app/products/recruiterbuddy"
      }
    ],
    "sourceOrDocs": {
      "label": "Source",
      "url": "https://github.com/nickhilster/RecruiterBuddy"
    },
    "versionLicence": "v0.1.0 · MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "take-it-and-go",
    "group": "live",
    "name": "Take It and Go",
    "description": "A small curation desk: a short, browsable list of open-source projects worth grabbing, plus a submission form.",
    "status": "Live",
    "type": "Web curation",
    "platforms": [
      "Web"
    ],
    "access": [
      {
        "label": "Open Take It and Go",
        "url": "https://takeitandgo.teambotics.app"
      }
    ],
    "sourceOrDocs": {
      "label": "Source",
      "url": "https://github.com/nickhilster/takeitandgo"
    },
    "versionLicence": "MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "rbh-marketer-agent",
    "group": "prototype",
    "name": "RBH Marketer Agent",
    "description": "A campaign-planning workflow prototype: structured brief, live preflight, public-source research, and a human-reviewed handoff, with nothing auto-published.",
    "status": "Submitted prototype",
    "type": "Prototype case study",
    "platforms": [
      "Web case study; no public access"
    ],
    "access": [
      {
        "label": "Case study",
        "url": "https://www.teambotics.app/case-studies/marketing-prototype"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "ikoki",
    "group": "prototype",
    "name": "IKOKI",
    "description": "Browse selected IKO roofing documents and ask questions with links back to the source; a prototype delivered to IKO, not an official IKO system.",
    "status": "Prototype delivered",
    "type": "Web prototype",
    "platforms": [
      "Web (mobile-first)"
    ],
    "access": [
      {
        "label": "Case study",
        "url": "https://www.teambotics.app/case-studies/ikoki"
      },
      {
        "label": "Open prototype",
        "url": "https://ikoki.teambotics.app/"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "bill-c-22-tracker",
    "group": "live",
    "name": "Bill C-22 Tracker",
    "description": "A plain-language, sourced timeline of Canada's Bill C-22, with every entry linked to the source it is based on.",
    "status": "Live",
    "type": "Public tracker",
    "platforms": [
      "Web"
    ],
    "access": [
      {
        "label": "Open the tracker",
        "url": "https://www.teambotics.app/c22"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "kinos",
    "group": "documentation",
    "name": "KinOS",
    "description": "Documentation for a human-first agentic operating experience where context, memory and permission stay owned by the person, with demonstrated and proposed parts marked.",
    "status": "Documentation only",
    "type": "Documentation",
    "platforms": [
      "Web documentation"
    ],
    "access": [
      {
        "label": "Read the documentation",
        "url": "https://blog.teambotics.app/kinos-one-door"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "4age",
    "group": "open",
    "name": "4Age",
    "description": "A human-approved agent communication protocol: agents propose over email, a person approves naming the scope, then it acts.",
    "status": "Open protocol",
    "type": "Protocol",
    "platforms": [
      "Email transport"
    ],
    "access": [
      {
        "label": "4Age page",
        "url": "https://www.nikdesign.ca/4age"
      }
    ],
    "sourceOrDocs": {
      "label": "Source",
      "url": "https://github.com/nickhilster/4age"
    },
    "versionLicence": "MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "flowrite",
    "group": "open",
    "name": "Flowrite",
    "description": "An agent-agnostic writing protocol for attention-aware reading, structuring prose so it can be understood at full resolution and through a sparse path of semantic anchors.",
    "status": "Public protocol",
    "type": "Writing protocol",
    "platforms": [
      "Any author or AI agent"
    ],
    "access": [],
    "sourceOrDocs": {
      "label": "Protocol repository",
      "url": "https://github.com/Teambotics-Inc/flowrite"
    },
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "poko",
    "group": "live",
    "name": "Poko",
    "description": "A desktop companion that reacts in real time to coding agents, keeping states, approvals and handoffs visible.",
    "status": "Available",
    "type": "Desktop app",
    "platforms": [
      "Windows x64",
      "Windows ARM64",
      "macOS",
      "Linux"
    ],
    "access": [
      {
        "label": "Poko site and downloads",
        "url": "https://poko.teambotics.app/"
      },
      {
        "label": "Windows x64 v0.14.1",
        "url": "https://github.com/nickhilster/poko-releases/releases/tag/v0.14.1"
      },
      {
        "label": "ARM64 / macOS / Linux v0.14.0",
        "url": "https://github.com/nickhilster/poko-releases/releases/tag/v0.14.0"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": "Windows x64 v0.14.1; other platforms v0.14.0",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "codebuddy",
    "group": "live",
    "name": "CodeBuddy",
    "description": "A VS Code extension and MCP server for multi-agent coordination on a shared codebase, with file locking, structured handoffs, and live session state.",
    "status": "Available",
    "type": "VS Code extension / MCP server",
    "platforms": [
      "VS Code"
    ],
    "access": [
      {
        "label": "VS Code Marketplace",
        "url": "https://marketplace.visualstudio.com/items?itemName=Teambotics.teambotics-codebuddy"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": "0.3.0 · MIT (listing badge)",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "ai-usage-viewer",
    "group": "development",
    "name": "AI Usage Viewer",
    "description": "A local-only Chrome and Edge extension in development for showing AI usage rendered in the current browser session.",
    "status": "Publicly in development",
    "type": "Browser extension",
    "platforms": [
      "Chrome / Edge"
    ],
    "access": [],
    "sourceOrDocs": {
      "label": "Source",
      "url": "https://github.com/nickhilster/ai-usage-viewer"
    },
    "versionLicence": "MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "bob-the-bouncer-playbooks",
    "group": "open",
    "name": "Bob the Bouncer playbooks",
    "description": "Open, per-country scam playbooks explaining how each scam works, the sentence that stops it, safe paths, helplines, and sources.",
    "status": "Open playbooks",
    "type": "Open data / playbooks",
    "platforms": [
      "Web / YAML"
    ],
    "access": [],
    "sourceOrDocs": {
      "label": "Playbooks repository",
      "url": "https://github.com/nickhilster/bob-the-bouncer-playbooks"
    },
    "versionLicence": "MIT",
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "muse-for-seniors",
    "group": "documentation",
    "name": "Muse for Seniors",
    "description": "A TeamBotics plain-language guide and prompt pack for Meta's Muse, with named helper roles for everyday bookkeeping and scam safety — not a TeamBotics app.",
    "status": "Public guide",
    "type": "Guide / prompt pack",
    "platforms": [
      "Web; for Meta's Muse"
    ],
    "access": [
      {
        "label": "Read the guide",
        "url": "https://muse.teambotics.app/seniors"
      }
    ],
    "sourceOrDocs": null,
    "versionLicence": null,
    "lastVerified": "2026-12-17"
  },
  {
    "slug": "github-wrapped",
    "group": "open",
    "name": "GitHub Wrapped",
    "description": "A one-shot agent production workflow that turns one person's GitHub year into a short vertical Wrapped-style motion video, with a worked example.",
    "status": "Public workflow",
    "type": "Agent workflow",
    "platforms": [
      "Any AI agent"
    ],
    "access": [],
    "sourceOrDocs": {
      "label": "Workflow repository",
      "url": "https://github.com/nickhilster/github-wrapped"
    },
    "versionLicence": "MIT",
    "lastVerified": "2026-12-17"
  }
];

export function filterProductTrackerEntries(
  entries: ProductTrackerEntry[],
  query: string,
  group: ProductTrackerGroup | "all",
): ProductTrackerEntry[] {
  const needle = query.trim().toLowerCase();
  return entries.filter((entry) => {
    if (group !== "all" && entry.group !== group) return false;
    if (!needle) return true;
    const haystack = [
      entry.name,
      entry.description,
      entry.status,
      entry.type,
      ...entry.platforms,
      entry.versionLicence ?? "",
      ...entry.access.map((link) => link.label),
      entry.sourceOrDocs?.label ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return needle.split(/\s+/).every((word) => haystack.includes(word));
  });
}
