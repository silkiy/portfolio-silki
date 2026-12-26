import Link from "next/link";
import { blogData } from "@/data/blogData";

export default function Journal() {
  const posts = Object.values(blogData).slice(0, 3);
  return (
    <section
      id="blog"
      className="journal-section page-width"
      aria-labelledby="journal-title"
    >
      <div className="journal-heading">
        <p className="section-label">03 / Notes from the process</p>
        <h2 id="journal-title">
          Notes from
          <br />
          the work.
        </h2>
        <Link className="text-link" href="/blog">
          Read the journal
        </Link>
      </div>
      <div className="journal-list">
        {posts.map((post) => (
          <Link
            className="journal-entry"
            href={`/blog/${post.slug}`}
            key={post.slug}
          >
            <p className="entry-topic">
              {post.tags[0]}
              <span>{post.readTime}</span>
            </p>
            <h3>{post.title.split(":")[0]}</h3>
            <p className="entry-summary">{post.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
