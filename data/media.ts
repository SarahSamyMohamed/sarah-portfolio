import dimensions from "./dimensions.json";
import { projects } from "./projects";
export const art: Record<string, string[]> = {
  "madinet-masr-community": ["cover", "before", "after-01", "after-02"],
  "the-knowledge-hub": ["cover", "before", "after", "outcome", "mobile"],
  "safe-investments": ["cover", "dashboard", "value", "outcome"],
  baheya: ["cover", "before", "after"],
  "orbion-ai": [
    "dark-03",
    "light",
    "dark-01",
    "dark-02",
    "dark-04",
    "dark-05",
    "dark-06",
  ],
  "forsa-finance": ["youthful", "minimal"],
  "health-ui": ["dark", "light"],
  "toyota-amtc": ["cover", "mobile"],
  "saadiyat-shores": ["cover", "mobile"],
  "beats-ai": ["cover", "mobile"],
  "deraya-insurance": ["cover", "mobile"],
  dsgnr: ["cover", "mobile"],
  "alchemy-experience": ["cover", "mobile"],
};
type Asset = {
  alt: string;
  attribution: string;
  optional: boolean;
  shape: string;
  src: string;
  poster?: string;
} & (
  { status: "available"; width: number; height: number } | { status: "missing" }
);
export const media: Record<string, Asset> = {};
function register(id: string, alt: string, shape = "wide", optional = false) {
  const size = dimensions[id as keyof typeof dimensions];
  const base = {
    alt,
    attribution: "Sarah Samy Mohamed · Figma portfolio",
    optional,
    shape,
    src: "/images/" + id + ".webp",
  };
  media[id] = size
    ? { ...base, status: "available", ...size }
    : { ...base, status: "missing" };
}
register("sarah/portrait", "Sarah Samy Mohamed", "square");
const labels: Record<string, string> = {
  cover: "project artwork",
  before: "original experience",
  after: "redesigned experience",
  "after-01": "housekeeping request details",
  "after-02": "housekeeping preparation",
  dashboard: "investment overview",
  value: "ownership and financial performance",
  outcome: "final interface",
  mobile: "mobile layout",
  minimal: "Minimal & Trustworthy",
  youthful: "Youthful & Energetic",
  light: "light theme",
  dark: "dark theme",
};
for (const p of projects)
  for (const f of art[p.slug]) {
    const label =
      p.slug === "orbion-ai"
        ? f === "light"
          ? "Initial light EN"
          : "Final dark AR · " + f.slice(-2)
        : labels[f];
    register(
      p.slug + "/" + f,
      p.name + " — " + label,
      (p.mobile && f !== "cover") || f === "mobile" ? "phone" : "wide",
    );
  }
for (const [file, label] of Object.entries({
  system: "Design system foundations",
  components: "Input component variants",
  tokens: "Responsive design tokens",
  documentation: "Screen behavior documentation",
  "mentoring-before": "Initial visual concepts",
  "mentoring-after": "Revised editorial concept",
  organization: "Figma file organization",
  "seat-cost": "Seat management",
  migration: "XD and Figma comparison",
  qa: "Quality control reporting",
}))
  register("expertise/" + file, label, "wide", true);

const coverOverrides: Record<string, { src: string; alt: string }> = {
  "orbion-ai": {
    src: "/assets/aistudio/Orbion_d2c2aa9f.png",
    alt: "Orbion AI — mobile app showcase",
  },
  "health-ui": {
    src: "/assets/aistudio/My_Health_AI_9eb8f265.png",
    alt: "My Health AI — mobile app showcase",
  },
  "forsa-finance": {
    src: "/assets/aistudio/Forsa_0e733aec.png",
    alt: "Forsa Finance — mobile app showcase",
  },
};

for (const [slug, { src, alt }] of Object.entries(coverOverrides)) {
  media[slug + "/cover"] = {
    src,
    alt,
    attribution: "Sarah Samy Mohamed · Figma portfolio",
    optional: false,
    shape: "wide",
    status: "available",
    width: 1370,
    height: 1080,
  };
}

