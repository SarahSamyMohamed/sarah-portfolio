import Link from "next/link";

export default function Missing() {
  return (
    <div className="wrap nf-page">
      <div className="numwrap nf-num">
        <h1 className="big">
          404<em className="accent-red">.</em>
        </h1>
      </div>
      <p className="nf-note">wrong turn — this page isn’t here</p>
      <div className="nf-links">
        <Link href="/">Back home →</Link>
        <Link href="/work">Explore all 13 projects →</Link>
      </div>
    </div>
  );
}
