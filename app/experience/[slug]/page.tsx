import { notFound } from "next/navigation";
import { experienceData } from "@/data/experienceData";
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
  return Object.keys(experienceData).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = experienceData[slug];
  return item
    ? pageMetadata({
        title: `${item.role} at ${item.company}`,
        description: item.summary,
        path: `/experience/${slug}`,
        image: "/images/wildan-silki-profile.jpeg",
      })
    : {};
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const item = experienceData[slug];
  if (!item) notFound();
  return (
    <>
      <StructuredData
        data={{
          "@type": "Article",
          headline: `${item.role} at ${item.company}`,
          description: item.summary,
          author: { "@type": "Person", name: "Wildan Silki" },
          mainEntityOfPage: `https://wildansilki.xyz/experience/${slug}`,
        }}
      />
      <EditorialPage
        category="Experience"
        title={item.role.split(" — ")[0]}
        intro={item.company}
        backHref="/#experience"
        backLabel="All experience"
        facts={[
          { label: "Period", value: item.period },
          { label: "Location", value: item.location },
          { label: "Engagement", value: item.type },
        ]}
      >
        <EditorialSection title="The role">
          <p>{plainText(item.summary)}</p>
          {item.companyUrl && (
            <div className="editorial-links">
              <a
                href={item.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit the organization ↗
              </a>
            </div>
          )}
        </EditorialSection>
        <EditorialSection title="What I worked on">
          <TextList items={item.responsibilities} />
        </EditorialSection>
        <EditorialSection title="Experience notes">
          <TextList items={item.achievements} />
        </EditorialSection>
        <EditorialSection title="Working materials">
          <p>{item.techStack.join(", ")}</p>
        </EditorialSection>
      </EditorialPage>
    </>
  );
}
