import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap blockspace">
      <h1>404 / Page missing</h1>
      <Link href="/work">Explore work ↗</Link>
    </div>
  );
}
