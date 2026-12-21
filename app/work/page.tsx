import Collection from "./collection";

export const metadata = {
  title: "Selected work",
  description:
    "Four UI/UX case studies and nine visual design projects for mobile and web.",
};

export default function Page() {
  return (
    <>
      <section className="wk-hero">
        <div className="wrap">
          <h1 className="wk-h">
            Work<span className="dot-red">.</span>
          </h1>
          <p className="wk-lead">
            13 projects spanning 4 UI/UX case studies and 9 visual design
            showcases across mobile and web. Interfaces built on clear structure
            and scalable design systems.
          </p>
        </div>
      </section>
      <Collection />
    </>
  );
}
