import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { art, media } from "@/data/media";

function resolveProjectImage(p: Project) {
  const cover = media[p.slug + "/cover"];
  if (cover?.status === "available") return cover;
  const fallbackKey =
    p.slug === "orbion-ai" ? "dark-01" : art[p.slug]?.[0];
  return fallbackKey ? media[p.slug + "/" + fallbackKey] : undefined;
}

function MarqueeCard({
  p,
  index,
  isClone = false,
  eager = false,
}: {
  p: Project;
  index: number;
  isClone?: boolean;
  eager?: boolean;
}) {
  const img = resolveProjectImage(p);
  const shortTitle = p.name.split(" — ")[0].split(" (")[0];
  const isCaseStudy = Boolean(p.premise);
  const category = isCaseStudy
    ? "Case study"
    : p.mobile
      ? "Mobile app"
      : "Website";

  return (
    <Link
      href={"/work/" + p.slug}
      className={"kp-peek-card kp-mq-card" + (isCaseStudy ? " is-case" : "")}
      tabIndex={isClone ? -1 : undefined}
    >
      <div className="kp-peek-media kp-mq-media">
        {img?.status === "available" && (
          <Image
            src={img.src}
            alt={isClone ? "" : img.alt}
            width={img.width}
            height={img.height}
            loading={eager ? "eager" : "lazy"}
            priority={eager}
            sizes="(max-width: 720px) 280px, (max-width: 1120px) 330px, 380px"
          />
        )}
        <span className="kp-peek-scrim kp-mq-scrim" aria-hidden="true" />
        <div className="kp-mq-top">
          <span className="kp-mq-title">{shortTitle}</span>
          <span className="kp-mq-num" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="kp-mq-bottom">
          <span className="kp-mq-cat">
            <span
              className={
                "kp-mq-dot " + (isCaseStudy ? "is-red" : "is-mustard")
              }
              aria-hidden="true"
            />
            {category}
          </span>
          <span className="kp-mq-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function WorkMarquee({ items }: { items: Project[] }) {
  // Row 1: All 4 case studies (moves left; repeated twice per half-track so wide screens never show a gap)
  // Row 2: All 9 visual design projects (moves right)
  const caseStudies = items.filter((p) => Boolean(p.premise));
  const visualProjects = items.filter((p) => !p.premise);

  return (
    <div
      className="kp-marquee"
      aria-label="Case studies on row 1 and projects on row 2, moving in opposite directions"
    >
      {/* Row 1 — Case studies only (moves left continuously) */}
      <div className="kp-marquee-viewport">
        <div className="kp-marquee-track is-left">
          <div className="kp-marquee-seq">
            {/* Keep .case-strip wrapping only the 4 unique case study links */}
            <div className="case-strip kp-marquee-group">
              {caseStudies.map((p, i) => (
                <MarqueeCard key={p.slug} p={p} index={i} eager={i < 4} />
              ))}
            </div>
            <div className="kp-marquee-group" aria-hidden="true">
              {caseStudies.map((p, i) => (
                <MarqueeCard
                  key={p.slug + "-fill"}
                  p={p}
                  index={i}
                  isClone
                />
              ))}
            </div>
          </div>

          <div className="kp-marquee-seq" aria-hidden="true">
            <div className="kp-marquee-group">
              {caseStudies.map((p, i) => (
                <MarqueeCard
                  key={p.slug + "-dup-a"}
                  p={p}
                  index={i}
                  isClone
                />
              ))}
            </div>
            <div className="kp-marquee-group">
              {caseStudies.map((p, i) => (
                <MarqueeCard
                  key={p.slug + "-dup-b"}
                  p={p}
                  index={i}
                  isClone
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 — Projects only (moves right continuously) */}
      <div className="kp-marquee-viewport">
        <div className="kp-marquee-track is-right">
          <div className="kp-marquee-seq">
            {visualProjects.map((p, i) => (
              <MarqueeCard key={p.slug} p={p} index={i} />
            ))}
          </div>

          <div className="kp-marquee-seq" aria-hidden="true">
            {visualProjects.map((p, i) => (
              <MarqueeCard
                key={p.slug + "-dup"}
                p={p}
                index={i}
                isClone
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
