import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import { art, media } from "@/data/media";
import { CutEdge } from "../../proof-marks";
import LaptopPrototype from "../../laptop-prototype";
import FooterDotCanvas from "../../footer-dot-canvas";

type Props = { params: Promise<{ slug: string }> };

type Highlight = { value: string; label: string };

type BandTone = "mustard" | "red" | "panel";

const caseMeta: Record<
  string,
  {
    band: BandTone;
    highlights: Highlight[];
    headings: Record<string, string>;
  }
> = {
  "madinet-masr-community": {
    band: "mustard",
    highlights: [
      { value: "5K+", label: "Google Play downloads across the app as a whole" },
      { value: "4", label: "clear stages from preparation to payment" },
      { value: "MVP+", label: "refined through real-world resident feedback" },
    ],
    headings: {
      Challenge: "A quick form that left residents guessing",
      Approach: "Turning a form into a guided service journey",
      Outcome: "Know exactly what happens next",
    },
  },
  "the-knowledge-hub": {
    band: "panel",
    highlights: [
      { value: "3 yrs", label: "of negotiations before testing the PoC" },
      { value: "PoC", label: "rated the strongest competing submission" },
      { value: "1", label: "persistent TKH anchor across partner brands" },
    ],
    headings: {
      Problem: "Shifting color schemes broke visitor orientation",
      Challenge: "A structural need after three years of talks",
      Insight: "Consistent cues build trust across brands",
      "Design decisions": "Anchor the host, localize the accent",
      Outcome: "A unified presence that won the contract",
    },
  },
  "safe-investments": {
    band: "panel",
    highlights: [
      { value: "Dec 2024", label: "launched by Madinet Masr Innovation Labs" },
      { value: "1 flow", label: "connecting ownership, value, and rental income" },
      { value: "EN / AR", label: "MVP Arabic and revamped English prototypes" },
    ],
    headings: {
      Challenge: "Explaining how property metrics connect",
      Decision: "Pair ownership stakes with real monetary value",
      Outcome: "One clear mobile journey for investors",
    },
  },
  baheya: {
    band: "red",
    highlights: [
      { value: "3", label: "care stages connected directly to giving" },
      { value: "Live", label: "interactive Figma prototype embedded below" },
      { value: "Web", label: "narrative-led nonprofit landing page redesign" },
    ],
    headings: {
      Problem: "Donation sat apart from the core story",
      Approach: "Connecting every gift to a stage of care",
      Outcome: "Clearer impact and a more focused hierarchy",
    },
  },
};

const bandFill: Record<BandTone, string> = {
  mustard: "#eab855",
  red: "#d92f1e",
  panel: "#161616",
};

const bandClass: Record<BandTone, string> = {
  mustard: "band-mustard",
  red: "band-red",
  panel: "band-paper",
};

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const p = await getProject(props);
  return {
    title: p.name,
    description: p.premise || p.description.split(". ")[0],
  };
}

function DecisionVisual({ slug }: { slug: string }) {
  if (slug === "madinet-masr-community") {
    return (
      <figure className="wl-diagram" aria-label="Redesigned housekeeping journey in four stages">
        <div className="wl-journey">
          <span className="wl-jline" aria-hidden="true" />
          <ol className="wl-jsteps">
            <li>
              <span className="wl-jnum">01</span>
              <b>Prepare</b>
              <small>Clear expectations upfront</small>
            </li>
            <li>
              <span className="wl-jnum">02</span>
              <b>Request</b>
              <small>Structured service details</small>
            </li>
            <li>
              <span className="wl-jnum">03</span>
              <b>Review</b>
              <small>Know when payment happens</small>
            </li>
            <li>
              <span className="wl-jnum">04</span>
              <b>Pay</b>
              <small>Guided completion</small>
            </li>
          </ol>
        </div>
        <figcaption className="hand wl-diag-note">
          from “submit a request and wait” to “know what happens next”
        </figcaption>
      </figure>
    );
  }

  if (slug === "the-knowledge-hub") {
    return (
      <div className="wl-tiles" aria-label="Multi-brand visual hierarchy rule">
        <div className="wl-tile is-anchor">
          <span className="wl-tile-k">Persistent anchor</span>
          <h3>TKH core identity</h3>
          <p>
            Global header, navigation cues, and primary CTAs stay in TKH’s brand
            colors on every page so visitors never lose track of where they are.
          </p>
        </div>
        <div className="wl-tile is-local">
          <span className="wl-tile-k">Localized accent</span>
          <h3>Partner university identity</h3>
          <p>
            Partner colors appear only in localized decorative accents such as
            section subtitles — honoring each branch without diluting the hub.
          </p>
        </div>
      </div>
    );
  }

  if (slug === "safe-investments") {
    return (
      <div className="wl-tiles is-three" aria-label="Information pairing principle">
        <div className="wl-tile is-anchor">
          <span className="wl-tile-k">Context</span>
          <h3>Ownership stake</h3>
          <p>Shows the investor’s percentage share in the property.</p>
        </div>
        <div className="wl-tile is-accent">
          <span className="wl-tile-k">Meaning</span>
          <h3>Paid &amp; current value</h3>
          <p>Pairs monetary figures directly beside the percentage.</p>
        </div>
        <div className="wl-tile is-local">
          <span className="wl-tile-k">Return</span>
          <h3>Rental income</h3>
          <p>Tracks performance and earnings in one continuous view.</p>
        </div>
      </div>
    );
  }

  if (slug === "baheya") {
    return (
      <div className="wl-tiles is-three" aria-label="Care journey giving stages">
        <div className="wl-tile is-on-red">
          <span className="wl-tile-k">Stage 01</span>
          <h3>Early detection</h3>
          <p>Invites supporters to fund screening and timely awareness.</p>
        </div>
        <div className="wl-tile is-on-red">
          <span className="wl-tile-k">Stage 02</span>
          <h3>Treatment</h3>
          <p>Connects contributions directly to active medical care.</p>
        </div>
        <div className="wl-tile is-on-red">
          <span className="wl-tile-k">Stage 03</span>
          <h3>Complete journey</h3>
          <p>Frames giving around standing beside a woman end to end.</p>
        </div>
      </div>
    );
  }

  return null;
}

function ArtworkGrid({
  p,
  files,
  showCaption = false,
}: {
  p: Project;
  files: string[];
  showCaption?: boolean;
}) {
  const visible = files.filter((file) => {
    const a = media[p.slug + "/" + file];
    return (
      a &&
      !(
        a.optional &&
        a.status === "missing" &&
        process.env.NODE_ENV === "production"
      )
    );
  });

  if (visible.length === 0) return null;

  return (
    <div
      className={
        "cs-art" +
        (visible.length === 1 ? " is-single" : "") +
        (visible.length >= 3 ? " is-multi" : "")
      }
    >
      {visible.map((file) => {
        const id = p.slug + "/" + file;
        const a = media[id];
        const isPhone = a.shape === "phone";
        return (
          <figure
            key={id}
            className={
              "cs-fig" +
              (isPhone ? " is-phone" : "") +
              (a.sharp ? " is-sharp" : "")
            }
          >
            <div className="cs-fig-media">
              {a.status === "available" ? (
                <Image
                  src={a.src}
                  alt={a.alt}
                  width={a.width}
                  height={a.height}
                  sizes={
                    visible.length === 1
                      ? "(max-width:760px) 92vw, 1180px"
                      : isPhone
                        ? "(max-width:760px) 84vw, 380px"
                        : "(max-width:760px) 92vw, 46vw"
                  }
                />
              ) : (
                <div className="placeholder wide">
                  <span>{a.alt} · Image pending</span>
                </div>
              )}
            </div>
            {showCaption && <figcaption>{a.alt}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}

function getSectionFiles(p: Project, title: string) {
  return art[p.slug].slice(1).filter((f) => {
    if (f === "before")
      return (
        title ===
        (p.slug === "madinet-masr-community" ? "Challenge" : "Problem")
      );
    if (["outcome", "mobile"].includes(f)) return title === "Outcome";
    return ["Approach", "Decision", "Design decisions"].includes(title);
  });
}

function CaseStudyChapter({
  p,
  item,
  index,
  meta,
}: {
  p: Project;
  item: [string, string];
  index: number;
  meta: (typeof caseMeta)[string];
}) {
  const [title, copy] = item;
  const files = getSectionFiles(p, title);
  const heading = meta.headings[title] || title;
  const isDecision = ["Approach", "Decision", "Design decisions"].includes(
    title,
  );
  const num = String(index + 1).padStart(2, "0");

  const inner = (
    <div className={"wrap wl-ch" + (isDecision ? " is-band-ch" : "")}>
      <div className="wl-chl">
        <span className="wl-no">{num}</span>
        <span className="wl-nm">{title}</span>
      </div>
      <div className="wl-body">
        <h2 id={"ch-" + index}>{heading}</h2>
        <p className="wl-lead">{copy}</p>
        {isDecision && <DecisionVisual slug={p.slug} />}
      </div>
      {files.length > 0 && (
        <div className="wl-media-full">
          <ArtworkGrid p={p} files={files} showCaption />
        </div>
      )}
    </div>
  );

  if (isDecision) {
    const fill = bandFill[meta.band];
    const toneClass = bandClass[meta.band];
    return (
      <section
        className={"band wl-dec-band wl-tone-" + meta.band}
        id={title.replaceAll(" ", "-")}
        aria-labelledby={"ch-" + index}
      >
        <CutEdge fill={fill} />
        <div className={"band-fill kp-dot-host " + toneClass}>
          <FooterDotCanvas
            spacing={22}
            baseAlpha={0.12}
            maxExtraAlpha={0.44}
            maxExtraRadius={4.0}
          />
          {inner}
        </div>
        <CutEdge fill={fill} flip />
      </section>
    );
  }

  return (
    <section
      className="wl-ch-wrap"
      id={title.replaceAll(" ", "-")}
      aria-labelledby={"ch-" + index}
    >
      {inner}
    </section>
  );
}

export default async function ProjectDetail(props: Props) {
  const p = await getProject(props);
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const isCaseStudy = Boolean(p.premise);
  const cover = media[p.slug + "/cover"];
  const kindLabel = isCaseStudy ? "Case study" : "Design project";
  const platformLabel = p.mobile ? "Mobile app" : "Website";
  const meta = caseMeta[p.slug];
  const showcaseFiles = art[p.slug].filter((f) => f !== "cover");
  const nextCover = media[next.slug + "/cover"];
  const nextKind =
    (next.premise ? "Case study" : "Design project") +
    " · " +
    (next.mobile ? "Mobile app" : "Website");

  return (
    <article className="wl-page">
      {/* ---------- Wallester-Inspired Dark Cut-Paper Hero Band ---------- */}
      <header className="wl-hero-band">
        <div className="band-fill band-paper kp-dot-host">
          <FooterDotCanvas
            spacing={22}
            baseAlpha={0.14}
            maxExtraAlpha={0.46}
            maxExtraRadius={4.0}
          />
          <div className="wrap wl-hero">
            <div className="wl-top">
              <Link className="wl-action" href="/work">
                ← All work
              </Link>
            </div>

            <div className="wl-split">
              <div className="wl-hero-copy">
                <p className="p-tag wl-kicker">
                  {kindLabel} · {platformLabel}
                </p>
                <h1 className="wl-h">
                  {p.name}
                  <span className="dot-red">.</span>
                </h1>
                {p.premise && (
                  <p className="hand wl-premise">“{p.premise}”</p>
                )}
                <p className="wl-desc">{p.description}</p>

                <dl className="wl-meta" aria-label="Project details">
                  <div>
                    <dt>Type</dt>
                    <dd>{kindLabel}</dd>
                  </div>
                  <div>
                    <dt>Platform</dt>
                    <dd>{platformLabel}</dd>
                  </div>
                  {p.role && (
                    <div>
                      <dt>Role</dt>
                      <dd>{p.role}</dd>
                    </div>
                  )}
                </dl>

                {(p.links.length > 0 || p.prototype) && (
                  <div className="wl-actions">
                    {p.prototype && (
                      <a className="wl-action" href="#Prototype">
                        Open prototype ↓
                      </a>
                    )}
                    {p.links.map(([label, url]) => (
                      <a
                        key={url}
                        className="wl-action"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {cover && cover.status === "available" && (
                <div className="wl-preview">
                  <figure
                    className={"wl-frame" + (p.mobile ? " is-mobile" : "")}
                  >
                    {!p.mobile && (
                      <div className="wl-chrome" aria-hidden="true">
                        <span className="wl-dot" />
                        <span className="wl-dot" />
                        <span className="wl-dot" />
                        <span className="wl-chrome-label">
                          {p.name} · {platformLabel}
                        </span>
                      </div>
                    )}
                    <div className="wl-frame-view">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        width={cover.width}
                        height={cover.height}
                        priority
                        sizes="(max-width:900px) 92vw, 46vw"
                      />
                    </div>
                  </figure>
                </div>
              )}
            </div>

            {isCaseStudy && meta && (
              <div className="wl-nums" aria-label="Case study highlights">
                {meta.highlights.map((h) => (
                  <div key={h.value} className="wl-stat">
                    <span className="wl-stat-n">{h.value}</span>
                    <span className="wl-stat-l">{h.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <CutEdge fill="#161616" flip />
      </header>

      {/* ---------- Case Study Chapters (4 deep stories) vs Screens (9 showcases) ---------- */}
      {isCaseStudy && meta ? (
        <>
          <div className="wrap">
            <nav className="wl-jump" aria-label="Case study chapters">
              {p.story.map(([t], idx) => (
                <a key={t} href={"#" + t.replaceAll(" ", "-")}>
                  <span>{String(idx + 1).padStart(2, "0")}</span> {t}
                </a>
              ))}
              {p.prototype && (
                <a href="#Prototype">
                  <span>{String(p.story.length + 1).padStart(2, "0")}</span>{" "}
                  Interactive prototype
                </a>
              )}
            </nav>
          </div>

          {p.story.map((item, idx) => (
            <CaseStudyChapter
              key={item[0]}
              p={p}
              item={item}
              index={idx}
              meta={meta}
            />
          ))}

          {p.prototype && (
            <section
              className="wl-ch-wrap"
              id="Prototype"
              aria-labelledby="cs-proto-h"
            >
              <div className="wrap wl-ch">
                <div className="wl-chl">
                  <span className="wl-no">
                    {String(p.story.length + 1).padStart(2, "0")}
                  </span>
                  <span className="wl-nm">Prototype</span>
                </div>
                <div className="wl-body">
                  <h2 id="cs-proto-h">Try the redesigned experience</h2>
                  <p className="wl-lead">
                    Explore the live Figma prototype directly inside the frame
                    below — scroll and click through the care journey.
                  </p>
                </div>
                <div className="wl-media-full">
                  <LaptopPrototype
                    src={p.prototype.src}
                    title={p.prototype.title}
                  />
                </div>
              </div>
            </section>
          )}

          <div className="wrap">
            <div className="cs-attrib">
              <small>Outcomes reported by Sarah Samy Mohamed</small>
              <div className="cs-attrib-links">
                <Link href="/expertise#process">Design process →</Link>
                {i === 1 && (
                  <Link href="/expertise#design-systems">Design systems →</Link>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <section className="wl-ch-wrap" aria-labelledby="cs-gallery-h">
          <div className="wrap wl-ch">
            <div className="wl-chl">
              <span className="wl-no">01</span>
              <span className="wl-nm">Screens</span>
            </div>
            <div className="wl-body">
              <h2 id="cs-gallery-h">Screens &amp; visual details</h2>
              <p className="wl-lead">
                Selected interface explorations and responsive views from{" "}
                {p.name}.
              </p>
            </div>
            <div className="wl-media-full">
              <ArtworkGrid
                p={p}
                files={showcaseFiles.length > 0 ? showcaseFiles : art[p.slug]}
                showCaption
              />
            </div>
          </div>
        </section>
      )}

      {/* ---------- Seamless Next-Project Preview ---------- */}
      <Link className="cs-next kp-dot-host" href={"/work/" + next.slug}>
        <FooterDotCanvas
          spacing={22}
          baseAlpha={0.14}
          maxExtraAlpha={0.46}
          maxExtraRadius={4.0}
        />
        <span className="wrap cs-next-grid">
          <span className="cs-next-copy">
            <span className="hand cs-next-k">
              up next — {next.premise ? "case study" : "project"}
            </span>
            <span className="cs-next-d">{nextKind}</span>
            <span className="cs-next-t">
              {next.name}
              <span className="dot-red">.</span>
            </span>
            <span className="cs-next-go">
              {next.premise ? "Read case study" : "View project"}{" "}
              <span aria-hidden="true">→</span>
            </span>
          </span>
          {nextCover && nextCover.status === "available" && (
            <Image
              src={nextCover.src}
              alt=""
              width={nextCover.width}
              height={nextCover.height}
              className="cs-next-img"
              sizes="(max-width:760px) 92vw, 420px"
            />
          )}
        </span>
      </Link>
    </article>
  );
}
