import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import { art, media } from "@/data/media";
import Glyph, { type GlyphName } from "../../glyphs";
import LaptopPrototype from "../../laptop-prototype";

type Props = { params: Promise<{ slug: string }> };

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

const sectionGlyphs: GlyphName[] = [
  "spark",
  "tri",
  "orbit",
  "burst",
  "clover",
];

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
    return a && !(a.optional && a.status === "missing" && process.env.NODE_ENV === "production");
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
                      ? "(max-width:760px) 92vw, 1100px"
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

function CaseStudySection({
  p,
  item,
  index,
}: {
  p: Project;
  item: [string, string];
  index: number;
}) {
  const [title, copy] = item;
  const files = art[p.slug].slice(1).filter((f) => {
    if (f === "before")
      return (
        title ===
        (p.slug === "madinet-masr-community" ? "Challenge" : "Problem")
      );
    if (["outcome", "mobile"].includes(f)) return title === "Outcome";
    return ["Approach", "Decision", "Design decisions"].includes(title);
  });

  return (
    <section
      className="cs-sec"
      id={title.replaceAll(" ", "-")}
      aria-labelledby={"cs-h-" + index}
    >
      <div className="cs-sec-grid">
        <div className="cs-sec-left">
          <p className="cs-sec-k">
            <span>{String(index + 1).padStart(2, "0")}</span> / {title}
          </p>
          <h2 className="cs-sec-h" id={"cs-h-" + index}>
            {title}
            <Glyph
              name={sectionGlyphs[index % sectionGlyphs.length]}
              spin={index % 2 === 1}
              className={index === 0 ? "gl-red" : "gl-mustard"}
            />
          </h2>
        </div>
        <div className="cs-sec-right">
          <p className="cs-text">{copy}</p>
        </div>
      </div>
      {files.length > 0 && <ArtworkGrid p={p} files={files} />}
    </section>
  );
}

export default async function ProjectDetail(props: Props) {
  const p = await getProject(props);
  const i = projects.indexOf(p);
  const prev = projects.at(i - 1)!;
  const next = projects[(i + 1) % projects.length];
  const isCaseStudy = Boolean(p.premise);
  const cover = media[p.slug + "/cover"];
  const primaryLink = p.links[0];
  const kindLabel = isCaseStudy ? "Case study" : "Design project";
  const platformLabel = p.mobile ? "Mobile app" : "Website";

  return (
    <article className="cs">
      <header className="wrap cs-head">
        <div className="cs-top">
          <Link className="pill pill-line" href="/work">
            ← All work
          </Link>
          <p className="cs-count">
            {isCaseStudy ? "Case" : "Project"}{" "}
            <b>{String(i + 1).padStart(2, "0")}</b> /{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
          <div className="cs-nav">
            <Link
              className="pill pill-line"
              href={"/work/" + prev.slug}
              aria-label={"Previous project: " + prev.name}
            >
              ← <span className="cs-nav-t">{prev.name}</span>
            </Link>
            <Link
              className="pill pill-line"
              href={"/work/" + next.slug}
              aria-label={"Next project: " + next.name}
            >
              <span className="cs-nav-t">{next.name}</span> →
            </Link>
          </div>
        </div>

        <div className="cs-intro">
          <div className="cs-pills">
            <span className="pill pill-line">
              <i className="mm-dot" aria-hidden="true" />
              {kindLabel}
            </span>
            <span className="pill pill-line">{platformLabel}</span>
          </div>
        </div>

        <h1 className="cs-h">
          {p.name}
          <span className="dot-red">.</span>
        </h1>

        <div className="cs-lede">
          <div className="cs-lede-copy">
            {p.premise && <p className="cs-premise">{p.premise}</p>}
            <p className="cs-story">{p.description}</p>
          </div>
          {primaryLink && (
            <a
              className="cs-ring"
              href={primaryLink[1]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={primaryLink[0] + " (opens in a new tab)"}
              title={primaryLink[0]}
            >
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <dl className="cs-facts" aria-label="Project info">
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
          {p.links.length > 0 && (
            <div className="cs-facts-links">
              <dt>Links</dt>
              <dd className="cs-links">
                {p.links.map(([label, url]) => (
                  <a
                    key={url}
                    className="pill pill-line"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </header>

      {cover && cover.status === "available" && (
        <div className="wrap">
          <figure className="cs-hero">
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              priority
              sizes="(max-width:760px) 94vw, 1320px"
            />
          </figure>
        </div>
      )}

      <div className="wrap cs-body">
        {isCaseStudy ? (
          <>
            <nav className="cs-jump" aria-label="Case study sections">
              {p.story.map(([t], idx) => (
                <a
                  key={t}
                  className="pill pill-line"
                  href={"#" + t.replaceAll(" ", "-")}
                >
                  <span>{String(idx + 1).padStart(2, "0")}</span> {t}
                </a>
              ))}
              {p.prototype && (
                <a className="pill pill-line" href="#Prototype">
                  <span>{String(p.story.length + 1).padStart(2, "0")}</span>{" "}
                  Interactive prototype
                </a>
              )}
            </nav>

            {p.story.map((item, idx) => (
              <CaseStudySection key={item[0]} p={p} item={item} index={idx} />
            ))}

            {p.prototype && (
              <section
                className="cs-sec"
                id="Prototype"
                aria-labelledby="cs-proto-h"
              >
                <div className="cs-sec-grid">
                  <div className="cs-sec-left">
                    <p className="cs-sec-k">
                      <span>{String(p.story.length + 1).padStart(2, "0")}</span>{" "}
                      / Prototype
                    </p>
                    <h2 className="cs-sec-h" id="cs-proto-h">
                      Interactive prototype
                      <Glyph name="orbit" spin className="gl-mustard" />
                    </h2>
                  </div>
                  <div className="cs-sec-right">
                    <p className="cs-text">
                      Explore the live Figma prototype directly inside the
                      screen below — scroll and click through the redesigned
                      experience.
                    </p>
                  </div>
                </div>
                <LaptopPrototype
                  src={p.prototype.src}
                  title={p.prototype.title}
                />
              </section>
            )}

            <div className="cs-attrib">
              <small>Outcomes reported by Sarah Samy Mohamed</small>
              <div className="cs-attrib-links">
                <Link className="pill pill-line" href="/expertise#process">
                  Design process <span aria-hidden="true">↗</span>
                </Link>
                {i === 1 && (
                  <Link
                    className="pill pill-line"
                    href="/expertise#design-systems"
                  >
                    Design systems <span aria-hidden="true">↗</span>
                  </Link>
                )}
              </div>
            </div>
          </>
        ) : (
          <section className="cs-sec" aria-labelledby="cs-gallery-h">
            <div className="cs-sec-grid">
              <div className="cs-sec-left">
                <p className="cs-sec-k">
                  <span>01</span> / Showcase
                </p>
                <h2 className="cs-sec-h" id="cs-gallery-h">
                  Screens &amp; details
                  <Glyph name="burst" spin className="gl-mustard" />
                </h2>
              </div>
              <div className="cs-sec-right">
                <p className="cs-text">
                  Selected screens and layout explorations from the{" "}
                  {p.name} design showcase.
                </p>
              </div>
            </div>
            <ArtworkGrid p={p} files={art[p.slug]} showCaption />
          </section>
        )}

      </div>

      {(() => {
        const nextCover = media[next.slug + "/cover"];
        const nextKind =
          (next.premise ? "Case study" : "Design project") +
          " · " +
          (next.mobile ? "Mobile app" : "Website");
        return (
          <Link className="cs-next" href={"/work/" + next.slug}>
            <span className="wrap">
              <span className="cs-next-k">
                Next {next.premise ? "case study" : "project"}
              </span>
              <span className="cs-next-t">
                <span>{next.name}</span>
                <span className="cs-next-arr" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="cs-next-d">{nextKind}</span>
              {nextCover && nextCover.status === "available" && (
                <Image
                  src={nextCover.src}
                  alt=""
                  width={nextCover.width}
                  height={nextCover.height}
                  className="cs-next-img"
                  sizes="(max-width:760px) 92vw, 440px"
                />
              )}
            </span>
          </Link>
        );
      })()}
    </article>
  );
}
