import Image from "next/image";
import Heading from "./heading";
import Link from "next/link";
import MetricCounter from "./metric-counter";
import { media, art } from "@/data/media";
import { areas } from "@/data/content";
import type { Project } from "@/data/projects";
export function AssetFrame({
  id,
  preview = false,
}: {
  id: string;
  preview?: boolean;
}) {
  const a = media[id];
  if (
    a.status === "missing" &&
    a.optional &&
    process.env.NODE_ENV === "production"
  )
    return null;
  return a.status === "available" ? (
    <Image
      src={a.src}
      alt={a.alt}
      width={a.width}
      height={a.height}
      priority={id === "sarah/portrait"}
      sizes={
        id === "sarah/portrait"
          ? "(max-width:700px) 48vw, 349px"
          : "(max-width:700px) 92vw, 50vw"
      }
    />
  ) : (
    <div className={"placeholder " + (preview ? "" : a.shape)}>
      <span>{a.alt} · Image pending</span>
    </div>
  );
}
export function MetricStrip({
  full = false,
  animate = false,
}: {
  full?: boolean;
  animate?: boolean;
}) {
  return (
    <div className="metrics">
      {[
        ["5+", "Years of experience"],
        ["55+", "Successful projects"],
        ["10+", "Industries"],
        ["10+", "Designers mentored"],
        ...(full
          ? [
              ["50%+", "Less development time"],
              ["~80%", "Less initial project setup time"],
            ]
          : []),
      ].map(([n, l], i) => (
        <div key={l}>
          {animate ? (
            <MetricCounter value={n} delay={i * 125} />
          ) : (
            <strong>{n}</strong>
          )}
          {l}
        </div>
      ))}
    </div>
  );
}
export function ChapterDivider({ work = false }: { work?: boolean }) {
  return (
    <section className="chapter" id={work ? "selected" : "beyond"}>
      <div className="wrap">
        <strong>0{work ? 1 : 2}</strong>
        <Heading>{work ? "Selected work" : "Beyond the UI"}</Heading>
        {work && (
          <div className="flex flex-wrap gap-6">
            <a href="#cases">Case studies ↓</a>
            <a href="#gallery">Design projects ↓</a>
          </div>
        )}
      </div>
    </section>
  );
}
function Preview({ p }: { p: Project }) {
  const files = p.premise
    ? ["cover"]
    : p.slug === "orbion-ai"
      ? ["dark-01", "dark-03", "dark-02"]
      : art[p.slug];
  return (
    <div className={"preview " + (p.premise ? "single" : "grouped")}>
      {files.map((f) => (
        <AssetFrame key={f} id={p.slug + "/" + f} preview />
      ))}
    </div>
  );
}
export function ProjectFeature({ p, index }: { p: Project; index: number }) {
  return (
    <article className={"feature gridline " + (index % 2 ? "reverse" : "")}>
      <Preview p={p} />
      <div>
        <span className="tag">
          0{index + 1} / {p.mobile ? "Mobile app" : "Website"}
        </span>
        <h3>{p.name}</h3>
        <p>{p.premise}</p>
        {p.role && <p>{p.role}</p>}
        <Link className="cta" href={"/work/" + p.slug}>
          View case study ↗
        </Link>
      </div>
    </article>
  );
}
export function ProjectGallery({ list }: { list: Project[] }) {
  return (
    <div className="gallery">
      {list.map((p) => (
        <Link href={"/work/" + p.slug} key={p.slug}>
          <Preview p={p} />
          <div className="flex justify-between items-center">
            <h3>{p.name}</h3>
            <span aria-hidden>↗</span>
          </div>
          <small>{p.mobile ? "Mobile" : "Website"}</small>
        </Link>
      ))}
    </div>
  );
}
export function ExpertiseSection() {
  return (
    <div>
      {areas.map(([id, label], i) => (
        <Link className="row" key={id} href={"/expertise#" + id}>
          <small>0{i + 1}</small>
          {label}
          <span>↗</span>
        </Link>
      ))}
    </div>
  );
}
