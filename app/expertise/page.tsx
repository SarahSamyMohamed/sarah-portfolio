import { areas, systems, steps, mentoring, workflow } from "@/data/content";
import { AssetFrame, ExpertiseSection } from "../ui";
export const metadata = {
  title: "Beyond the UI",
  description:
    "Design systems, a flexible 19-step design process, mentoring and workflow ownership.",
};
function Entries({ list }: { list: string[][] }) {
  return (
    <dl>
      {list.map(([t, c]) => (
        <div className="entry" key={t}>
          <dt>{t}</dt>
          <dd>{c}</dd>
        </div>
      ))}
    </dl>
  );
}
function Demo({ name }: { name: string }) {
  return <AssetFrame id={"expertise/" + name} />;
}
export default function Expertise() {
  return (
    <div className="wrap blockspace">
      <h1>Beyond the UI</h1>
      <ExpertiseSection />
      {areas.map(([id, title], i) => (
        <section key={id} id={id} className="blockspace">
          <span className="tag">0{i + 1}</span>
          <h2>{title}</h2>
          {i === 0 && (
            <>
              <p>
                I created reusable, scalable design systems to avoid rebuilding
                core styles, components and structure for every project. Using
                tokens and AI, I saw at least 50% less development time compared
                with prior months and ~80% less initial project setup time.
              </p>
              <div className="gallery">
                {["system", "components", "tokens", "documentation"].map(
                  (n, j) => (
                    <div key={n}>
                      <Demo name={n} />
                      <Entries
                        list={systems.slice([0, 0, 2, 5][j], [0, 2, 5, 6][j])}
                      />
                    </div>
                  ),
                )}
              </div>
            </>
          )}
          {i === 1 && (
            <>
              <p>I adapt these steps to each project.</p>
              {[
                "Audit & discovery",
                "Definition",
                "Visual design",
                "Delivery",
              ].map((label, j) => {
                const start = [0, 4, 8, 16][j],
                  end = [4, 8, 16, 19][j];
                return (
                  <details key={label}>
                    <summary>
                      {start + 1}–{end} / {label}
                    </summary>
                    <ol start={start + 1}>
                      {steps.slice(start, end).map(([t, c]) => (
                        <li key={t}>
                          {t} — {c}
                        </li>
                      ))}
                    </ol>
                  </details>
                );
              })}
            </>
          )}
          {i === 2 && (
            <>
              <Entries list={mentoring} />
              <div className="gallery">
                <Demo name="mentoring-before" />
                <Demo name="mentoring-after" />
              </div>
            </>
          )}
          {i === 3 &&
            workflow.map((item, k) => (
              <div className="split" key={item[0]}>
                <Entries list={[item]} />
                <Demo
                  name={["organization", "seat-cost", "migration", "qa"][k]}
                />
              </div>
            ))}
        </section>
      ))}
    </div>
  );
}
