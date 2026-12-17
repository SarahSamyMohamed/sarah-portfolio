import { about, career } from "@/data/content";
import { MetricStrip, AssetFrame } from "../ui";
export const metadata = {
  title: "About Sarah Samy Mohamed",
  description: about,
};
function Timeline() {
  return (
    <dl>
      {career.map(([name, copy]) => (
        <div className="split entry" key={name}>
          <dt>{name}</dt>
          <dd>{copy}</dd>
        </div>
      ))}
    </dl>
  );
}
export default function About() {
  return (
    <div className="wrap blockspace">
      <div className="split">
        <h1>Sarah Samy Mohamed</h1>
        <div>
          <AssetFrame id="sarah/portrait" />
          <p>{about}</p>
        </div>
      </div>
      <h2 className="mt-20">Career highlights</h2>
      <MetricStrip full />
      <p>
        Time savings reflect my experience using reusable systems, tokens and AI
        compared with earlier work.
      </p>
      <section className="blockspace">
        <h2>Career</h2>
        <Timeline />
      </section>
      <section className="split">
        <h2>From colleagues</h2>
        <div>
          <p>
            My former manager described me as a loyal and reliable team member.
            My design lead saw me as a go-to person for Figma, structure and
            workflow clarity.
          </p>
          <blockquote className="lead">“The office Wikipedia.”</blockquote>
        </div>
      </section>
    </div>
  );
}
