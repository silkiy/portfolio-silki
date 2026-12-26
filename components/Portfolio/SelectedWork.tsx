import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/data/projectsData";
import { WSMark } from "./WSMark";

const selected = [
  {
    slug: "resolume-ffgl-plugins",
    title: "Resolume FFGL",
    category: "Creative tools",
    description: "Video sources and effects for live visuals.",
    stack: "C++ / OpenGL / GLSL",
    image: "/images/project-resolume-beat-mosaic.png",
    alt: "BeatMosaic plugin comparing the original visual and its shuffled output",
    width: 1440,
    height: 646,
    study: "live",
  },
  {
    slug: "tani-cerdas",
    title: "Tani Cerdas",
    category: "Web platform",
    description: "Agricultural data and cooperative tools.",
    stack: "Next.js / Full stack",
    image: "/images/project-tani-cerdas-agricultural-nextjs.png",
    alt: "Tani Cerdas agricultural website and village dashboard",
    width: 1000,
    height: 625,
    study: "web",
  },
  {
    slug: "blayu-mobile",
    title: "Blayu Mobile",
    category: "Mobile application",
    description: "A management app for a football academy.",
    stack: "Flutter / Mobile",
    image: "/images/project-blayu-mobile-flutter-tracking.png",
    alt: "Blayu football academy app screens from the supplied Google Play listing",
    width: 2560,
    height: 1600,
    study: "mobile",
  },
];

export default function SelectedWork() {
  const remaining = Object.values(projectsData).filter(
    (project) => !selected.some(({ slug }) => slug === project.slug),
  );
  return (
    <section
      id="projects"
      className="studio-work page-width"
      aria-labelledby="work-title"
    >
      <aside className="work-rail">
        <nav aria-label="Selected project index">
          {selected.map((project, index) => (
            <a key={project.slug} href={`#work-${project.slug}`}>
              <span>0{index + 1}</span>
              {project.title}
            </a>
          ))}
        </nav>
      </aside>
      <div className="work-sequence">
        <header className="studio-work-heading">
          <span className="work-mark-slot" aria-hidden="true"><WSMark /></span>
          <h2 id="work-title">
            Selected
            <br />
            work<span> / 03</span>
          </h2>
        </header>
        {selected.map((project, index) => (
          <article
            key={project.slug}
            id={`work-${project.slug}`}
            className="project-chapter"
          >
            <Link
              className="project-study-link"
              href={`/projects/${project.slug}`}
              aria-label={`View ${project.slug === "resolume-ffgl-plugins" ? "Resolume FFGL Plugins" : project.title} case study`}
            >
              <div className="project-heading">
                <span className="project-number">0{index + 1}</span>
                <h3>{project.title}</h3>
                <span className="project-category">{project.category}</span>
              </div>
              <div className={`project-visual project-visual-${project.study}`}>
                <div
                  className={
                    project.study === "mobile"
                      ? "app-screen-crop"
                      : "project-image"
                  }
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 760px) 90vw, 65vw"
                  />
                </div>
              </div>
              <div className="project-caption">
                <p>{project.description}</p>
                <span>
                  View case study <span aria-hidden="true">↗</span>
                </span>
              </div>
              <div className="project-colophon">
                <span>{project.stack}</span>
                <span>{projectsData[project.slug].timeline}</span>
              </div>
            </Link>
          </article>
        ))}
        <details className="project-index disclosure">
          <summary>
            <span>More things I have built</span>
            <span className="disclosure-meta">
              {String(remaining.length).padStart(2, "0")} projects{" "}
              <span className="disclosure-sign" aria-hidden="true" />
            </span>
          </summary>
          <div className="project-index-list">
            {remaining.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="index-row"
              >
                <span>{project.title.split(" — ")[0]}</span>
                <span className="index-role">{project.role}</span>
                <span>{project.timeline}</span>
              </Link>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
