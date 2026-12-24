export type Project = {
  /** Unique, url-safe. Used as the React key. */
  slug: string;
  name: string;
  /** 1-2 sentences. Shown on the card, no markdown. */
  description: string;
  tags: string[];
  /** If set, the whole card links here (opens in a new tab). Omit for unlaunched/private work. */
  url?: string;
  /** Optional live app. Adds a "try it yourself here" link after the description. */
  demo?: string;
  year: number;
};

// Add a project by adding an entry here — the page sorts by year descending,
// and projects from the same year keep the order they're listed in here.
export const projects: Project[] = [
  {
    slug: "gopherfy",
    name: "gopherfy",
    description:
      "Discord bot: email OTP proves @umn.edu ownership, remembers the user, and auto-assigns verified when they join any server running Gopherfy. Currently supporting 3,700+ members.",
    tags: [
      "JavaScript",
      "Node.js",
      "Discord.js",
      "Express",
      "SQLite",
      "AWS",
      "Jest",
      "GitHub Actions",
    ],
    url: "https://github.com/ravindu-ranasinghe/Gopherfy",
    year: 2026,
  },
  {
    slug: "dishpute",
    name: "dishpute",
    description:
      "O1 Summit hackathon finalist project: an agentic dispute assistant that helps restaurants fight missing-item chargebacks on delivery platforms.",
    tags: [
      "TypeScript",
      "Next.js",
      "Express",
      "SQLite",
      "Claude API",
      "ElevenLabs",
      "Twilio",
      "TinyFish",
    ],
    url: "https://github.com/Ritpra93/Dishpute",
    year: 2026,
  },
  {
    slug: "shelfie",
    name: "shelfie",
    description:
      "Installable web app for tracking Smiski and Sonny Angel collections. It identifies figures from a photo with an on-device model, tracks eBay prices, and lets friends compare shelves and trade. Currently supporting 10+ users.",
    tags: [
      "JavaScript",
      "PWA",
      "Firebase",
      "Firestore",
      "ONNX Runtime",
      "DINOv2",
      "eBay API",
      "GitHub Actions",
    ],
    url: "https://github.com/HeEric2007/shelfie",
    demo: "https://heeric2007.github.io/shelfie/",
    year: 2026,
  },
  {
    slug: "merit",
    name: "merit",
    description:
      "Built for the 2026 University Blockchain Conference (UBC) Hackathon: paid code review on GitHub. Maintainers escrow a USDC reward on Arc testnet before review starts, and reviewers claim it once the maintainer approves that their feedback led to a fix.",
    tags: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "Solidity"],
    url: "https://github.com/ravindu-ranasinghe/merit",
    year: 2026,
  },
  {
    slug: "gophertranscript",
    name: "gophertranscript",
    description:
      "Bookmarklet that saves UMN lecture transcripts from UNITE and Canvas as text or caption files. On UNITE, it can export a whole course as a single zip.",
    tags: ["JavaScript", "Bookmarklet"],
    url: "https://github.com/HeEric2007/GopherTranscript",
    year: 2026,
  },
];
