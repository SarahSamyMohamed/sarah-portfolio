import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { art, media } from "@/data/media";

function getCardImage(p: Project) {
  const cover = media[p.slug + "/cover"];
  if (cover && cover.status === "available") return cover;
  const file = p.premise
    ? "cover"
    : p.slug === "orbion-ai"
      ? "dark-01"
      : art[p.slug][0];
  return media[p.slug + "/" + file];
}

function ProjectTile({ p, duplicate = false }: { p: Project; duplicate?: boolean }) {
  const img = getCardImage(p);
  const hasFullCover = Boolean(
    media[p.slug + "/cover"] && media[p.slug + "/cover"].status === "available",
  );
  const isPhone = !hasFullCover && !p.premise && p.mobile;
  const isWebsite = !hasFullCover && !p.premise && !p.mobile;
  const kind = p.premise
    ? p.mobile
      ? "Case study · Mobile"
      : "Case study · Web"
    : p.mobile
      ? "Mobile app"
      : "Website";
  const desc = p.premise || p.description.split(". ")[0] + ".";

  return (
    <Link
      href={"/work/" + p.slug}
      className="mq-card"
      tabIndex={duplicate ? -1 : undefined}
      aria-hidden={duplicate || undefined}
      draggable={false}
    >
      <div
        className={
          "mq-media" +
          (isPhone ? " is-phone" : "") +
          (isWebsite ? " is-website" : "")
        }
      >
        {img && img.status === "available" ? (
          <Image
            src={img.src}
            alt={duplicate ? "" : img.alt}
            width={img.width}
            height={img.height}
            draggable={false}
            sizes="(max-width:760px) 82vw, 440px"
          />
        ) : (
          <span className="mq-fallback">{p.name}</span>
        )}
        <span className="mq-go" aria-hidden="true">
          ↗
        </span>
        <span className="mq-ov" aria-hidden="true">
          <span className="mq-ov-head">
            <span className="mq-ov-title">{p.name}</span>
          </span>
          <span className="mq-ov-desc">{desc}</span>
          <span className="pill pill-line mq-ov-pill">{kind}</span>
        </span>
      </div>
      <div className="mq-meta">
        <b>{p.name}</b>
        <em>{kind}</em>
      </div>
    </Link>
  );
}

export default function WorkMarquee({
  rowOne,
  rowTwo,
}: {
  rowOne: Project[];
  rowTwo: Project[];
}) {
  return (
    <div className="mq-wrap">
      <div
        className="mq"
        role="region"
        aria-label="Case studies, row one"
      >
        <div className="mq-track">
          {rowOne.map((p) => (
            <ProjectTile key={"a-" + p.slug} p={p} />
          ))}
          {rowOne.map((p) => (
            <ProjectTile key={"b-" + p.slug} p={p} duplicate />
          ))}
        </div>
      </div>
      <div
        className="mq mq-rev"
        role="region"
        aria-label="Design projects, row two"
      >
        <div className="mq-track">
          {rowTwo.map((p) => (
            <ProjectTile key={"c-" + p.slug} p={p} />
          ))}
          {rowTwo.map((p) => (
            <ProjectTile key={"d-" + p.slug} p={p} duplicate />
          ))}
        </div>
      </div>
    </div>
  );
}
