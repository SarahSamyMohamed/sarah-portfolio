import Link from "next/link";
import Heading from "./heading";
import HomeMotion from "./home-motion";
import HeroGreeting from "./hero-greeting";
import ProjectCarousel from "./project-carousel";
import { projects } from "@/data/projects";
import { about } from "@/data/content";
import {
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
          <a className="cta" href="#cases">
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
      <ProjectCarousel
        id="cases"
        title="Case studies"
        summary="Four end-to-end UI/UX journeys across community living, education, finance and healthcare."
        items={projects.slice(0, 4)}
        ctaLabel="View case study"
      />
      <ProjectCarousel
        id="gallery"
        title="Design projects"
        summary="Nine mobile and website showcases spanning AI, fintech, real estate, insurance and automotive."
        items={projects.slice(4)}
        ctaLabel="View project"
        archiveHref="/work#design"
        archiveLabel="All nine design projects"
      />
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
