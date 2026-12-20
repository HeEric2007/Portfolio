export type Experience = {
  role: string;
  org: string;
  /** Path under /public to a square logo, e.g. "/logos/foo.png". Omit if you don't have one. */
  logo?: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or omit for "present" */
  end?: string;
  /** Leave empty for roles that haven't started yet. */
  bullets: string[];
};

// Add a role here — order doesn't matter, the page sorts by start date descending.
export const experience: Experience[] = [
  {
    role: "incoming software engineering intern",
    org: "unitedhealth group (optum)",
    logo: "/logos/optum.svg",
    start: "2027-06",
    end: "2027-08",
    bullets: [],
  },
  {
    role: "incoming software engineering intern",
    org: "entravia",
    logo: "/logos/entravia.png",
    start: "2027-01",
    end: "2027-05",
    bullets: [],
  },
  {
    role: "software engineering intern",
    org: "billion dollar startup ideas",
    logo: "/logos/bdsi.png",
    start: "2024-06",
    end: "2024-08",
    bullets: [
      "joined a 4-person team to build one of the company's startup ideas, a spanish-immersion learning game.",
      "built the game's branching npc dialogue system in unity (c#), plus a trivia module that quizzed players on vocabulary from those conversations.",
      "shipped a playable prototype in 8 weeks and pitched it directly to the company's ceo.",
    ],
  },
];
