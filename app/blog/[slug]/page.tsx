import { notFound } from "next/navigation";
import { blogData } from "@/data/blogData";
import {
  EditorialPage,
  EditorialSection,
  LinkedParagraph,
  StructuredData,
  pageMetadata,
} from "@/components/Editorial/Editorial";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return Object.keys(blogData).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogData[slug];
  return post
    ? pageMetadata({
        title: post.title,
        description: post.summary,
        path: `/blog/${slug}`,
        date: post.date,
      })
    : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogData[slug];
  if (!post) notFound();
  return (
    <>
      <StructuredData
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          author: {
            "@type": "Person",
            name: "Wildan Silki",
            url: "https://wildansilki.xyz",
          },
          mainEntityOfPage: `https://wildansilki.xyz/blog/${slug}`,
        }}
      />
      <EditorialPage
        category="Journal / Notes from the process"
        title={post.title}
        intro={post.summary}
        backHref="/blog"
        backLabel="All journal entries"
        facts={[
          {
            label: "Published",
            value: new Date(`${post.date}T12:00:00Z`).toLocaleDateString(
              "en-GB",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              },
            ),
          },
          { label: "Reading time", value: post.readTime },
          { label: "Filed under", value: post.tags.join(", ") },
        ]}
      >
        {post.content.map((section) => (
          <EditorialSection key={section.heading} title={section.heading}>
            {section.body.map((paragraph, index) => (
              <LinkedParagraph key={index} text={paragraph} />
            ))}
            {section.code && (
              <figure className="code-example">
                <figcaption>{section.code.language}</figcaption>
                <pre
                  tabIndex={0}
                  aria-label={`Code example in ${section.code.language}`}
                >
                  <code>{section.code.snippet}</code>
                </pre>
              </figure>
            )}
          </EditorialSection>
        ))}
        <div className="article-byline">
          <span>Written by</span>
          <p>Wildan Silki</p>
          <span>Software engineer, Indonesia.</span>
        </div>
      </EditorialPage>
    </>
  );
}
