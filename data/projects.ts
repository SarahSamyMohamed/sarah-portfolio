export type Project = {
  name: string;
  slug: string;
  mobile: boolean;
  slides: string;
  role?: string;
  premise?: string;
  description: string;
  story: [string, string][];
  links: [string, string][];
  prototype?: { title: string; src: string };
};
export const projects: Project[] = [
  {
    name: "Madinet Masr Community",
    slug: "madinet-masr-community",
    mobile: true,
    slides: "9–12",
    role: "Lead UI/UX design across app versions.",
    premise:
      "From submitting a request to understanding the entire service journey.",
    description:
      "Madinet Masr Community helps homeowners and family members manage daily community life, including unit access, guest passes, services, complaints, payments, notifications and events. We designed core service journeys for the MVP, then refined the experience using user feedback and real-world usage.",
    story: [
      [
        "Challenge",
        "Housekeeping requests originally relied on a simple form. Residents could submit quickly but were unclear what happened next, when payment was required and what to expect throughout the process.",
      ],
      [
        "Approach",
        "We redesigned the request as a step-by-step journey, from preparation and request details to review and payment. Before: a form focused on submission. After: a structured service flow that sets expectations at every stage.",
      ],
      [
        "Outcome",
        "The redesign shifted the experience from “Submit a request and wait” to “Know exactly what happens next,” reducing ambiguity and giving residents greater clarity. The app reached 5K+ Google Play downloads. This figure covers the app as a whole.",
      ],
    ],
    links: [
      ["App Store", "https://apps.apple.com/eg/app/madinet-masr/id6670177241"],
      [
        "Google Play",
        "https://play.google.com/store/apps/details?id=com.madinetmasr.community&hl=en",
      ],
      ["Client feedback", "https://www.facebook.com/share/p/19HbBatxpY/"],
      [
        "MVP AR prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A16460&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
      [
        "Facelift EN prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A10769&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "The Knowledge Hub Universities (TKH)",
    slug: "the-knowledge-hub",
    mobile: false,
    slides: "13–18",
    premise:
      "One cohesive digital experience across multiple university brands.",
    description:
      "TKH is an international educational hub in Egypt’s New Administrative Capital, hosting branch campuses of international universities.",
    story: [
      [
        "Problem",
        "Visitors felt disoriented on partner university pages because the entire color scheme changed. They could not tell whether they were still within TKH or had been redirected elsewhere. TKH’s master brand identity was diluted.",
      ],
      [
        "Challenge",
        "The legacy site appeared polished; the need was structural rather than simply cosmetic. After three years of business development and negotiations, the client agreed to test a proof of concept.",
      ],
      [
        "Insight",
        "User feedback and heuristic evaluation indicated that consistent global navigation cues support orientation and trust across multi-brand platforms. Visitors needed clarity about who hosted the content, how to return, and who owned key actions.",
      ],
      [
        "Design decisions",
        "Keep the global header and primary CTAs in TKH’s core brand colors; introduce partner colors only in localized decorative accents, such as section subtitles. This creates a persistent visual anchor while preserving individual university identity.",
      ],
      [
        "Outcome",
        "The design restored a consistent TKH presence and addressed disorientation. According to the presentation, the client rated the PoC the strongest competing submission and the execution secured the contract.",
      ],
    ],
    links: [
      ["Live website", "https://tkh.edu.eg/"],
      [
        "Figma prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=0-1&starting-point-node-id=4%3A44384&scaling=min-zoom&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "SAFE — Real Estate Investment App",
    slug: "safe-investments",
    mobile: true,
    slides: "19–22",
    premise: "Making fractional property ownership understandable.",
    description:
      "SAFE, developed by Madinet Masr Innovation Labs, allows investors to own a fraction of a property. My focus was translating complex property and financial data into a clear, approachable mobile interface.",
    story: [
      [
        "Challenge",
        "Users must understand which property they own, their percentage, invested amount, current value, rental income and performance over time. The challenge was explaining the relationships between these measures, not merely displaying data.",
      ],
      [
        "Decision",
        "Pair ownership percentages with monetary values, showing paid and current value alongside the stake. The percentage provides context; the monetary value provides meaning. This is intended to reduce mental calculation.",
      ],
      [
        "Outcome",
        "A single mobile journey connects ownership, investment performance and rental income. SAFE launched in December 2024 according to the deck.",
      ],
    ],
    links: [
      [
        "App Store",
        "https://apps.apple.com/eg/app/safe-investments/id6738397531",
      ],
      [
        "Google Play",
        "https://play.google.com/store/apps/details?id=com.madinetmasr.safe&hl=en",
      ],
      ["Client feedback", "https://www.facebook.com/share/p/19HbBatxpY/"],
      [
        "MVP AR prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A3324&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
      [
        "Revamp EN prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A766&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "Baheya — Landing Page",
    slug: "baheya",
    mobile: false,
    slides: "23–25",
    premise: "Turning donations into a meaningful care journey.",
    description:
      "Baheya is a breast cancer organization that relies on donations to sustain its mission. I redesigned the landing page to connect giving with stages of a woman’s care journey.",
    story: [
      [
        "Problem",
        "Donation was a secondary, isolated action instead of a central part of the homepage narrative.",
      ],
      [
        "Approach",
        "Integrate donation across Early Detection, Treatment and Complete Journey, showing supporters how contributions can create impact rather than simply asking them to donate.",
      ],
      [
        "Outcome",
        "A narrative-led giving experience, clearer impact communication and a more focused hierarchy designed to support clarity and conversion goals.",
      ],
    ],
    links: [],
    prototype: {
      title: "Baheya Website interactive Figma prototype",
      src: "https://embed.figma.com/proto/XrQoXXxvjJliNKvZ3CLj92/Baheya-Website?node-id=3719-1588&p=f&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=3719%3A1588&embed-host=share",
    },
  },
  {
    name: "Orbion AI",
    slug: "orbion-ai",
    mobile: true,
    slides: "27",
    description:
      "AI-driven white-labeled community management app simplifying residential tasks through voice commands and scalable workflows. I led visual design and supported UX research and design in phase two, focusing on reusable components, token-based theming and adaptable interfaces.",
    story: [],
    links: [
      [
        "Initial light EN prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A35337&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
      [
        "Final dark AR prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A31414&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "Forsa Finance",
    slug: "forsa-finance",
    mobile: true,
    slides: "28",
    description:
      "A buy-now-pay-later app supporting high-value purchases through flexible installments across merchant categories. I explored two initial visual directions, aiming for a simple, trustworthy experience across browsing, offers, payments and purchase completion.",
    story: [],
    links: [
      [
        "Youthful & Energetic prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A40313&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
      [
        "Minimal & Trustworthy prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A37530&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "My Health AI",
    slug: "health-ui",
    mobile: true,
    slides: "29",
    description:
      "An AI-driven health app translating biometric data, including steps, sleep and vital metrics, into wellness insights. Initiated in a joint workshop with two UX designers; I helped lead consolidation of distinct concepts into a scalable interface system focused on data visualization and engagement.",
    story: [],
    links: [
      [
        "Dark prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A50878&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
      [
        "Light prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=4-2&starting-point-node-id=4%3A51273&scaling=scale-down&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "Toyota AMTC",
    slug: "toyota-amtc",
    mobile: false,
    slides: "30",
    description:
      "An automotive brochureware website presenting Toyota’s vehicle lineup through a clean, structured, brand-focused experience. I led visual design, shaping model exploration, comparison and feature discovery.",
    story: [],
    links: [["Live website", "https://www.toyotayemen.com/en/"]],
  },
  {
    name: "Saadiyat Shores",
    slug: "saadiyat-shores",
    mobile: false,
    slides: "31",
    description:
      "A premium real estate website presenting refined coastal living. I led visual design, shaping a brand-aligned experience introducing lifestyle, location, amenities and property details to potential buyers.",
    story: [],
    links: [
      [
        "Figma prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=0-1&starting-point-node-id=4%3A47734&scaling=min-zoom&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "Beats AI",
    slug: "beats-ai",
    mobile: false,
    slides: "32",
    description:
      "A webkeyz intelligent workplace assistant integrating with existing team tools. In collaboration with my design lead, I worked on a dark, modern SaaS landing page with AI-inspired gradients, integration visuals and a clear narrative around value, onboarding, use cases and conversion.",
    story: [],
    links: [
      ["Live website", "https://beats-ai.webflow.io/"],
      [
        "Figma prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=0-1&starting-point-node-id=4%3A45138&scaling=min-zoom&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "Deraya Insurance",
    slug: "deraya-insurance",
    mobile: false,
    slides: "33",
    description:
      "A digital brokerage platform for individuals and businesses exploring medical, motor, life and business insurance. I led visual design and lightly supported UX, shaping a clear, trustworthy journey for understanding coverage options.",
    story: [],
    links: [
      [
        "Live website",
        "https://di-officialsite-website-production.azurewebsites.net/en",
      ],
      ["Client feedback", "https://www.facebook.com/share/p/1B2V3u6q8X/"],
      [
        "Figma prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=0-1&starting-point-node-id=4%3A46701&scaling=min-zoom&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "dsgnr",
    slug: "dsgnr",
    mobile: false,
    slides: "34",
    description:
      "A node-based AI platform for interior designers, connecting site photos, sketches and moodboards to refine renders. I supported the initial visual direction and structure of an earlier landing page, explaining the workflow and product value.",
    story: [],
    links: [
      [
        "Figma prototype",
        "https://www.figma.com/proto/yhsW7kyyfgU4bVJp0rLftg/Prototypes?node-id=0-1&starting-point-node-id=4%3A49074&scaling=min-zoom&content-scaling=fixed&show-proto-sidebar=1",
      ],
    ],
  },
  {
    name: "Alchemy Experience",
    slug: "alchemy-experience",
    mobile: false,
    slides: "35",
    description:
      "A digital experience unifying Tamara Haus’s hospitality, wellness, dining, retail and cultural offerings as a lifestyle destination. The refined editorial visual language reflects the brand while helping visitors discover what is happening within the building. My role: visual concept mentoring, later leading UI/UX design.",
    story: [],
    links: [],
  },
];
