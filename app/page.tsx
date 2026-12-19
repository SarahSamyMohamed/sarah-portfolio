import Link from "next/link";
import Heading from "./heading";
import HomeMotion from "./home-motion";
import HeroGreeting from "./hero-greeting";
import { projects } from "@/data/projects";
import { about } from "@/data/content";
import {
  ChapterDivider,
  ProjectFeature,
  ProjectGallery,
  AssetFrame,
  MetricStrip,
  ExpertiseSection,
} from "./ui";
export default function Home() {
  return (
    <>
      <HomeMotion />
      <section className="wrap hero gridline">
        <div>
          <h1>
            <HeroGreeting /> <span>I’m</span>
            <br />
            <em>Sarah</em>
          </h1>
          <p>Senior UI/UX Designer &amp; Design Systems Expert</p>
          <a className="cta" href="#selected">
            Explore selected work ↓
          </a>
        </div>
        <div className="portrait">
          <AssetFrame id="sarah/portrait" />
        </div>
      </section>
      <div className="wrap">
        <MetricStrip animate />
      </div>
      <ChapterDivider work />
      <section className="wrap blockspace" id="cases">
        <Heading>Case studies</Heading>
        {projects.slice(0, 4).map((p, i) => (
          <ProjectFeature key={p.slug} p={p} index={i} />
        ))}
      </section>
      <section className="wrap blockspace" id="gallery">
        <Heading>Design projects</Heading>
        <ProjectGallery list={[4, 5, 7, 8].map((i) => projects[i])} />
        <Link className="cta" href="/work#design">
          All nine design projects ↗
        </Link>
      </section>
      <ChapterDivider />
      <div className="wrap blockspace">
        <ExpertiseSection />
      </div>
      <section className="wrap blockspace split">
        <Heading>About Sarah</Heading>
        <div>
          <p>{about}</p>
          <Link className="cta" href="/about">
            Full story ↗
          </Link>
        </div>
      </section>
    </>
  );
}
