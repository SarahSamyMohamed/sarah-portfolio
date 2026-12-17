import Collection from "./collection";
export const metadata = {
  title: "Selected work",
  description:
    "Four UI/UX case studies and nine visual design projects for mobile and web.",
};
export default function Page() {
  return (
    <div className="wrap blockspace">
      <h1>Selected work</h1>
      <Collection />
    </div>
  );
}
