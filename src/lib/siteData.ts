export type Experience = {
  role: string;
  subtext: string;
  company: string;
  timeFrame: string;
  /** Optional expandable snippet. Wrap each bullet's key phrase in **double asterisks**. */
  details?: {
    slug: string;
    bullets: string[];
    stack: string[];
  };
};

const experiences: readonly Experience[] = [
  {
    role: "software engineer intern",
    subtext: "market data tools for trading",
    company: "bmo capital markets",
    timeFrame: "sept 2026 - dec 2026",
    details: {
      slug: "bmo-cm",
      bullets: [
        "optimized the **rag evaluation pipeline** for an internal data-governance chatbot, cutting benchmark runs from ~1 hr to under 40 min by halving grading work, pooling llm clients, and tuning concurrency to rate limits.",
        "built a **daily pnl-attribution save-down** for the us and cad rates desks, archiving live trading data to parquet through airflow so historical attribution stays viewable past the feed's 3-month retention.",
        "made the **intraday market-data refresh** behind the rates trading dashboards self-healing, using per-asset-class scheduling and hard timeouts to restart hung workers instead of silently serving stale data.",
      ],
      stack: [
        "python",
        "flask",
        "postgresql",
        "airflow",
        "langchain",
        "kubernetes",
        "react",
      ],
    },
  },
  {
    role: "ai automation engineer",
    subtext: "autonomous ai pipelines",
    company: "edvisingu ai",
    timeFrame: "may 2026 - present",
  },
  {
    role: "software developer intern",
    subtext: "internal tooling",
    company: "skyjack inc.",
    timeFrame: "jan 2026 - may 2026",
  },
  {
    role: "software developer",
    subtext: "ground station subteam",
    company: "uw orbital",
    timeFrame: "jan 2026 - present",
  },
  {
    role: "ios developer",
    subtext: "mental health + wellness apps",
    company: "career education council",
    timeFrame: "jun 2024 - aug 2024",
  },
];

export const siteData = {
  email: "emily.yu1@uwaterloo.ca",
  sunsetImage:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80",
  heroLines: [
    "computer engineering @ university of waterloo",
    "seeking summer 2027 internships!",
  ],
  intro:
    "hi, i'm emily! i'm a computer engineering student at the university of waterloo focused on backend engineering. i'm interested in exploring data infrastructure, distributed systems, and performance engineering, with an eye toward how these come together in financial systems modeling. i love learning new technologies, building, and growing along the way. always happy to chat, so feel free to reach out!",
  experiences,
  projects: [
    {
      name: "touch/",
      stack: "Python, pytest, Hypothesis, mypy",
      description:
        "a deterministic limit order book and matching engine in Python, with an interactive visualizer that replays every trade.",
      descriptionTbd: true,
      href: "https://github.com/emilyyu07/matching-engine.git",
      previewName: "touch",
      previewImage: "/project/Touch.png",
    },
    {
      name: "bathroom-bestie/",
      stack: "TypeScript, React Native (Expo), Fastify, PostgreSQL, Gemini API",
      description:
        "hack the valley 11 winner - a deterministic safety net for a night out that alerts your friends when the plan goes off-script.",
      descriptionTbd: true,
      href: "https://github.com/emilyyu07/bathroom-bestie.git",
      previewName: "bathroom-bestie",
      previewImage: "/project/BathroomBestie.png",
    },
    {
      name: "marketcheck/",
      stack: "Python, Polars, Typer, Pydantic",
      description:
        " a command-line data quality auditor that catches gaps, bad ticks, and split artifacts in historical us-equity ohlcv data — and never reports a check it couldn't run as a pass.",
      descriptionTbd: true,
      href: "https://github.com/emilyyu07/marketcheck.git",
      previewName: "marketcheck",
      previewImage: "/project/marketcheck.png",
    },
    {
      name: "strider/",
      stack: "FastAPI, Python, PostgreSQL (PostGIS), Ollama",
      description:
        " a semantic routing engine that translates natural language running prompts into personalized loop routes across the kitchener-waterloo-guelph region.",
      descriptionTbd: true,
      href: "https://github.com/emilyyu07/strider.git",
      previewName: "strider",
      previewImage: "/project/strider.png",
    },
    {
      name: "pricedelta/",
      stack: "Node.js, TypeScript, PostgreSQL, Redis",
      description:
        "an automated price intelligence engine that scrapes retail pages on a schedule and delivers real-time alerts when your target price is hit.",
      descriptionTbd: true,
      href: "https://github.com/emilyyu07/price-delta.git",
      previewName: "price-delta",
      previewImage: "/project/price-delta.png",
    },

    {
      name: "new-guelph-times-games/",
      stack: "Java, React",
      description:
        "a new york times-inspired word game suite (wordle, connections, mini crossword) — made in guelph :)",
      descriptionTbd: true,
      href: "https://github.com/emilyyu07/new-guelph-times-games.git",
      previewName: "new-guelph-times-games",
      previewImage: "/project/ngt.png",
    },
    {
      name: "portfolio/",
      stack: "Next.js, TypeScript, Tailwind",
      description: "this current website!",
      descriptionTbd: true,
      href: "https://github.com/emilyyu07/portfolio.git",
      previewName: "portfolio",
      previewImage: "/project/portfolio.png",
    },
  ],
  misc: {
    plantImage:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
    shoesImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    recordImage:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
    berriesImage:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=1200&q=80",
    plantText: "currently thriving",
    stravaUsername: "@emilyyu",
    songTitle: "sunset rollercoaster",
    songArtist: "my jinji",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/emilyyu01",
      shortLabel: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/emilyyu07",
      shortLabel: "github",
    },
    {
      label: "Email",
      href: "mailto:hello@emily.yu1@uwaterloo.ca",
      shortLabel: "email",
    },
  ],
} as const;
