import { notFound } from "next/navigation";
import { achievementsData } from "@/data/achievementsData";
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
  return Object.keys(achievementsData).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = achievementsData[slug];
  return item
    ? pageMetadata({
        title: item.title,
        description: item.summary,
        path: `/achievements/${slug}`,
        image: item.image,
      })
    : {};
}

export default async function AchievementPage({ params }: Props) {
  const { slug } = await params;
  const item = achievementsData[slug];
  if (!item) notFound();
  return (
    <>
      <StructuredData
        data={{
          "@type": "Article",
          headline: item.title,
          description: item.summary,
          image: `https://wildansilki.xyz${item.image}`,
          author: { "@type": "Person", name: "Wildan Silki" },
          mainEntityOfPage: `https://wildansilki.xyz/achievements/${slug}`,
        }}
      />
      <EditorialPage
        category="Milestones & recognition"
        title={item.title}
        intro={item.summary}
        backHref="/#achievements"
        backLabel="All milestones"
        image={{ src: item.image, alt: item.title }}
        facts={[
          { label: "Presented by", value: item.issuer },
          { label: "Date", value: item.date },
          { label: "Category", value: item.category },
        ]}
      >
        <EditorialSection title="Why it matters">
          <p>{plainText(item.significance)}</p>
        </EditorialSection>
        <EditorialSection title="Looking back">
          <TextList items={item.highlights} />
          {item.credentialPdf && (
            <div className="editorial-links">
              <a
                href={item.credentialPdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                View the certificate (PDF) ↗
              </a>
            </div>
          )}
        </EditorialSection>
      </EditorialPage>
    </>
  );
}
