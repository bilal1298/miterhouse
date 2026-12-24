export const siteConfig = {
  // ── Core identity ──────────────────────────────────────────────
  name: "Miter House",
  tagline: "Practical home improvement guides: real costs, real steps, and when to call a pro.",
  description:
    "Miter House publishes no-fluff home improvement guides — real costs, real steps, real trade-offs — written for DIYers and budget-conscious homeowners.",
  // Homepage <title> — keep under ~60 chars
  seoTitle: "Miter House — Practical Home Improvement Guides",
  // Small line above the logo in the masthead
  mastheadLine: "Practical guides for the working homeowner",
  siteUrl: "https://miterhouse.com",
  // Square raster logo (Organization / Article publisher schema) and default social share image
  logo: "/images/brand/logo-512.png",
  ogDefaultImage: "/images/brand/og-default.png",
  language: "en",
  locale: "en_US",

  // ── Niche & audience ───────────────────────────────────────────
  niche: "home improvement",
  audience: "US homeowners — DIYers and budget-conscious renovators",
  brandVoice:
    "Direct, practical, and opinionated. Talks to the reader as \"you\", gives real steps and cost ranges, flags the gotchas, and skips the filler. Never claims personal, hands-on experience.",

  // ── Categories ─────────────────────────────────────────────────
  categories: [
    "Kitchen & Bath Remodeling",
    "Budget & Planning",
    "Flooring & Tile",
    "Painting & Walls",
    "Outdoor & Landscaping",
    "Plumbing & Electrical",
    "Basement & Attic",
    "Tools & Materials",
    "Roofing & Exterior",
    "Heating & Cooling",
    "Windows & Doors",
  ] as const,

  categoryDescriptions: {
    "Kitchen & Bath Remodeling": "Real costs and step-by-step guides for your next kitchen or bathroom project.",
    "Flooring & Tile": "From subfloor prep to grout — practical flooring guides for every room.",
    "Painting & Walls": "Techniques, product picks, and honest advice for interior and exterior painting.",
    "Outdoor & Landscaping": "Decks, patios, gardens, and curb appeal projects you can tackle yourself.",
    "Plumbing & Electrical": "Know when to DIY and when to call a pro — plus the basics you can handle.",
    "Basement & Attic": "Finishing, waterproofing, insulation, and making unused space livable.",
    "Tools & Materials": "Honest reviews and comparisons of the tools and materials that matter.",
    "Budget & Planning": "Cost breakdowns, project planning, and how to get the most from your budget.",
    "Roofing & Exterior": "Roofs, siding, gutters, and the exterior work that keeps water out of your house.",
    "Heating & Cooling": "Furnaces, heat pumps, mini splits, and AC — what they cost, why they fail, and what you can fix yourself.",
    "Windows & Doors": "Replacement windows, entry doors, and garage doors: costs, materials, and repairs.",
  } as Record<string, string>,

  // Terms of Use safety paragraph
  safetyNotice:
    "Home improvement projects involve inherent risks. Always consult qualified professionals for electrical, plumbing, and structural work. Follow local building codes and obtain necessary permits.",

  // ── About page ─────────────────────────────────────────────────
  about: {
    intro: [
      "Miter House publishes practical home improvement guides: what a project costs, how it's done, where it goes wrong, and when the job needs a licensed pro.",
      "Most home improvement advice online is either too vague to act on or padded to hit a word count. The goal here is the opposite — specific numbers, clear steps, and a straight answer on whether to do it yourself.",
    ],
    coverIntro:
      "The guides focus on projects homeowners take on themselves, and on budgeting smartly when the job calls for a professional:",
    standards: [
      "Costs are given as ranges, because prices swing by region, season, and house. Use them to sanity-check quotes, not as a final number.",
      "When a job needs a permit, a licensed trade, or carries real safety risk — gas lines, electrical panels, structural work — the guide says so plainly.",
      "No invented statistics, studies, quotes, or reviews.",
      "Guides are updated when prices, codes, or incentives change. Spot an error? Email us and we'll fix it.",
    ],
  },

  // ── Author persona(s) ─────────────────────────────────────────
  authors: {
    "daniel-ware": {
      name: "Daniel Ware",
      slug: "daniel-ware",
      bio: "Daniel Ware is the byline behind Miter House's guides: practical, no-fluff articles on what home projects cost, how they're done, where they go wrong, and when the job needs a licensed pro.",
      avatar: "/images/authors/daniel-ware.webp",
      // Author bio link for guest/sponsored contributors — rendered rel="sponsored"
      externalUrl: "",
    },
  },
  defaultAuthor: "daniel-ware",

  // ── Navigation ─────────────────────────────────────────────────
  nav: [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog/" },
    { label: "About", href: "/about/" },
    { label: "Write for Us", href: "/write-for-us/" },
    { label: "Contact", href: "/contact/" },
  ],

  // ── Theme (GATHER editorial tokens — drives CSS variables) ────
  theme: {
    paper: "#F6F1E9",
    paper2: "#EFE8DC",
    paper3: "#E7DECF",
    ink: "#1B1916",
    inkSoft: "#4B463E",
    muted: "#6E665A",
    line: "#D8CFBF",
    accent: "#BB4626",
    accentDeep: "#8F3318",
    fontDisplay: '"Fraunces", Georgia, serif',
    fontRead: '"Newsreader", Georgia, serif',
    fontLabel: '"Hanken Grotesk", system-ui, sans-serif',
    maxWidth: "1240px",
    // Self-hosted: after changing this URL run `node scripts/fetch-fonts.mjs`
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,400..900&family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=Hanken+Grotesk:wght@400;500;600;700;800&display=swap",
  },

  // ── Monetization ───────────────────────────────────────────────
  adsense: {
    publisherId: "ca-pub-5270217345374675",
    slots: {
      display: "9530585246",
      inArticle: "7642788501",
      multiplex: "2035238604",
    },
  },

  // ── Analytics ──────────────────────────────────────────────────
  analytics: {
    gaId: "G-BL1P85EJK6",
  },

  // ── Contact & social ───────────────────────────────────────────
  email: "hello@miterhouse.com",
  forms: {
    newsletterEndpoint: "https://n8n.pracxcel.com.au/webhook/miter-house-newsletter",
    contactEndpoint: "https://n8n.pracxcel.com.au/webhook/miter-house-contact",
  },
  turnstileSiteKey: "0x4AAAAAADf2YEvMRSN3U8cW",
  social: {
    twitter: "",
    facebook: "",
    pinterest: "",
  },

  // ── Sponsored guest posts (Write for Us page) ─────────────────
  guestPost: {
    wordCount: "1,200–2,500",
    maxExternalLinks: 2,
    reviewTime: "1–3 business days",
    paymentWindowHours: 72,
    readers: "homeowners",
    niches: "home improvement, renovation, DIY, and interior design",
    topics: [
      "Home improvement",
      "Home renovation and remodeling",
      "DIY projects",
      "Kitchen and bathroom upgrades",
      "Interior design",
      "Painting and decorating",
      "Flooring",
      "Roofing",
      "Plumbing",
      "Electrical improvements",
      "Lighting",
      "Landscaping and gardening",
      "Home maintenance",
      "Other closely related home and property improvement topics",
    ],
  },

  // ── Publishing ─────────────────────────────────────────────────
  postsPerPage: 12,
  publishCadencePerDay: 2,
  wordRange: "1200-2200",
} as const;

export type Category = (typeof siteConfig.categories)[number];
