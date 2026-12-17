import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import { art, media } from "@/data/media";
import { AssetFrame } from "../../ui";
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
function Artwork({ p, files }: { p: Project; files: string[] }) {
  return (
    <div className="art">
      {files.map((file) => {
        const id = p.slug + "/" + file;
        const a = media[id];
        return a.optional &&
          a.status === "missing" &&
          process.env.NODE_ENV === "production" ? null : (
          <figure key={id} className={a.shape}>
            <AssetFrame id={id} />
            {!p.premise && <figcaption>{a.alt}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}
function CaseStudySection({ p, item }: { p: Project; item: [string, string] }) {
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
    <section id={title.replaceAll(" ", "-")}>
      <h2>{title}</h2>
      <p>{copy}</p>
      {files.length > 0 && <Artwork p={p} files={files} />}
    </section>
  );
}
export default async function ProjectDetail(props: Props) {
  const p = await getProject(props),
    i = projects.indexOf(p),
    prev = projects.at(i - 1)!,
    next = projects[(i + 1) % projects.length];
  return (
    <article className="wrap blockspace">
      <div className="tag">
        <Link href="/work">All work</Link> /{" "}
        {p.premise ? "Case study" : "Design project"} /{" "}
        {p.mobile ? "Mobile app" : "Website"}
      </div>
      <h1>{p.name}</h1>
      {p.premise && <p className="lead">{p.premise}</p>}
      <p>{p.description}</p>
      {p.role && <p>Role — {p.role}</p>}
      <div className="flex flex-wrap gap-x-6 gap-y-3 my-8">
        {p.links.map(([label, url]) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            {label} ↗
          </a>
        ))}
      </div>
      <Artwork p={p} files={p.premise ? ["cover"] : art[p.slug]} />
      {p.premise && (
        <div className="story">
          <nav aria-label="Case study sections">
            {p.story.map(([t]) => (
              <a key={t} href={"#" + t.replaceAll(" ", "-")}>
                {t}
              </a>
            ))}
          </nav>
          <div>
            {p.story.map((item) => (
              <CaseStudySection key={item[0]} p={p} item={item} />
            ))}
            <small>Outcomes reported by Sarah Samy Mohamed</small>
            <div className="flex flex-wrap gap-6 mt-6">
              <Link href="/expertise#process">Design process ↗</Link>
              {i === 1 && (
                <Link href="/expertise#design-systems">Design systems ↗</Link>
              )}
            </div>
          </div>
        </div>
      )}
      <nav className="pager" aria-label="Other projects">
        <Link href={"/work/" + prev.slug}>
          ← Previous
          <br />
          {prev.name}
        </Link>
        <Link href={"/work/" + next.slug}>
          Next →<br />
          {next.name}
        </Link>
      </nav>
    </article>
  );
}
