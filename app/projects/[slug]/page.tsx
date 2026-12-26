import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/data/projectsData";
import {
  EditorialPage,
  EditorialSection,
  StructuredData,
  TextList,
  pageMetadata,
  plainText,
} from "@/components/Editorial/Editorial";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projectsData[slug];
  return project
    ? pageMetadata({
        title: project.title,
        description: project.tagline,
        path: `/projects/${slug}`,
        image: project.heroImage,
      })
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projectsData[slug];
  if (!project) notFound();
  const all = Object.values(projectsData);
  const next =
    all[(all.findIndex((item) => item.slug === slug) + 1) % all.length];
  return (
    <>
      <StructuredData
        data={{
          "@type": "CreativeWork",
          name: project.title,
          description: project.overview,
          url: `https://wildansilki.xyz/projects/${slug}`,
          image: `https://wildansilki.xyz${project.heroImage}`,
          author: {
            "@type": "Person",
            name: "Wildan Silki",
            url: "https://wildansilki.xyz",
          },
        }}
      />
      <EditorialPage
        category="Selected work / Case study"
        title={project.title.split(" — ")[0]}
        intro={project.tagline}
        backHref="/#projects"
        backLabel="All work"
        image={{ src: project.heroImage, alt: project.title }}
        facts={[
          { label: "Role", value: project.role },
          { label: "Period", value: project.timeline },
          { label: "Built with", value: project.techStack.join(", ") },
        ]}
      >
        <EditorialSection title="The project">
          <p>{plainText(project.overview)}</p>
          <div className="editorial-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {new URL(project.githubUrl).pathname.split("/").filter(Boolean)
                  .length > 1
                  ? "Source on GitHub"
                  : "GitHub profile"}{" "}
                ↗
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open project ↗
              </a>
            )}
          </div>
        </EditorialSection>
        <EditorialSection title="The starting point">
          <p>{plainText(project.problem)}</p>
        </EditorialSection>
        <EditorialSection title="The approach">
          <p>{plainText(project.solution)}</p>
          <TextList items={project.architecture} />
        </EditorialSection>
        <EditorialSection title="Working through it">
          {project.challenges.map((challenge) => (
            <div className="editorial-subsection" key={challenge.problem}>
              <h3>{plainText(challenge.problem)}</h3>
              <p>{plainText(challenge.solution)}</p>
            </div>
          ))}
        </EditorialSection>
        <EditorialSection title="Project notes">
          <TextList items={project.keyResults} />
        </EditorialSection>
        {project.galleryImages && (
          <EditorialSection title="A closer look">
            <div className="editorial-gallery">
              {project.galleryImages.map((image) => (
                <figure key={image.src}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 760px) 90vw, 60vw"
                  />
                  <figcaption>{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </EditorialSection>
        )}
        <Link className="next-project" href={`/projects/${next.slug}`}>
          <span>Next project</span>
          <strong>{next.title.split(" — ")[0]}</strong>
        </Link>
      </EditorialPage>
    </>
  );
}
