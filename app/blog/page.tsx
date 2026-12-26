import Link from "next/link";
import { blogData } from "@/data/blogData";
import { StructuredData, pageMetadata } from "@/components/Editorial/Editorial";

export const metadata = pageMetadata({
  title: "Journal",
  description:
    "Notes on software, smart contracts, creative tools, and things I learn along the way.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = Object.values(blogData).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  return (
    <div className="journal-index page-width">
      <StructuredData
        data={{
          "@type": "Blog",
          name: "Wildan Silki’s Journal",
          url: "https://wildansilki.xyz/blog",
          author: { "@type": "Person", name: "Wildan Silki" },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: post.date,
            url: `https://wildansilki.xyz/blog/${post.slug}`,
          })),
        }}
      />
      <Link href="/" className="text-link editorial-back">
        Back to the portfolio
      </Link>
      <header className="journal-index-header">
        <p className="section-label">Notes from the process</p>
        <h1>The journal.</h1>
        <p>
          Things I’m building, working through,
          <br />
          and learning along the way.
        </p>
      </header>
      <div className="journal-index-list">
        {posts.map((post) => (
          <Link
            className="journal-index-entry"
            href={`/blog/${post.slug}`}
            key={post.slug}
          >
            <time dateTime={post.date}>
              {post.date.slice(0, 4)} / {post.date.slice(5, 7)}
            </time>
            <div>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
              <span>{post.tags.join(" / ")}</span>
            </div>
            <span className="index-reading-time">{post.readTime}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
