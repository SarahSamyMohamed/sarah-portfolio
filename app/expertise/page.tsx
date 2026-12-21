import ExpertiseShowcase from "./expertise-showcase";

export const metadata = {
  title: "Expertise — Beyond the UI",
  description:
    "Design systems, a flexible 19-step design process, mentoring and workflow ownership.",
};

export default function Expertise() {
  return (
    <>
      <section className="wk-hero">
        <div className="wrap">
          <h1 className="wk-h">
            Expertise<span className="dot-red">.</span>
          </h1>
          <p className="wk-lead">
            Design systems, a flexible 19-step design process, mentoring, and
            workflow ownership. Reusable foundations that hold up across
            products, teams, and launches.
          </p>
        </div>
      </section>
      <ExpertiseShowcase />
    </>
  );
}
