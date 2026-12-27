import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { seoMetadata } from "@/data/seoMetadata";

export const plainText = (text: string) => text.replace(/\s*\u2014\s*/g, ", ");

type PageInfo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  date?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  date,
}: PageInfo): Metadata {
  title = seoMetadata[path]?.title || plainText(title);
  description = seoMetadata[path]?.description || plainText(description);
  const url = `https://wildansilki.xyz${path}`;
  const images = [
    {
      url: image || "/logo/wildan-silki-software-engineer-logo.png",
      alt: plainText(title),
    },
  ];
  return {
    title: plainText(title),
    description: plainText(description),
    alternates: { canonical: url },
    openGraph: {
      title: plainText(title),
      description: plainText(description),
      url,
      type: "article",
      images,
      ...(date ? { publishedTime: date } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: plainText(title),
      description: plainText(description),
      images,
    },
  };
}

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

type EditorialProps = {
  category: string;
  title: string;
  intro: string;
  backHref: string;
  backLabel: string;
  image?: { src: string; alt: string };
  facts?: { label: string; value: string }[];
  children: ReactNode;
};

export function EditorialPage({
  category,
  title,
  intro,
  backHref,
  backLabel,
  image,
  facts,
  children,
}: EditorialProps) {
  return (
    <article className="editorial-page page-width">
      <Link className="editorial-back text-link" href={backHref}>
        {backLabel}
      </Link>
      <header className="editorial-header">
        <p className="section-label">{category}</p>
        <h1>{plainText(title)}</h1>
        <p className="editorial-lead">{plainText(intro)}</p>
        {facts && (
          <dl className="editorial-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{plainText(fact.value)}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>
      {image && (
        <figure className="editorial-hero">
          <Image
            src={image.src}
            alt={plainText(image.alt)}
            width={1600}
            height={1000}
            sizes="(max-width: 760px) 90vw, 85vw"
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      )}
      <div className="editorial-body">{children}</div>
      <footer className="editorial-end">
        <Link className="text-link" href={backHref}>
          {backLabel}
        </Link>
        <Link className="text-link" href="/#contact">
          Have something in mind? Let’s talk.
        </Link>
      </footer>
    </article>
  );
}

export function EditorialSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="editorial-section">
      <h2>{plainText(title)}</h2>
      <div className="editorial-prose">{children}</div>
    </section>
  );
}

export function TextList({ items }: { items: string[] }) {
  return (
    <ul className="editorial-list">
      {items.map((item) => (
        <li key={item}>{plainText(item)}</li>
      ))}
    </ul>
  );
}

export function LinkedParagraph({ text }: { text: string }) {
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s]+)/g;
  const nodes: ReactNode[] = [];
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index!;
    if (start > offset) nodes.push(plainText(text.slice(offset, start)));
    const href = match[2] || match[3];
    nodes.push(
      <a key={start} href={href} target="_blank" rel="noopener noreferrer">
        {match[1] || href} <span aria-hidden="true">↗</span>
      </a>,
    );
    offset = start + match[0].length;
  }
  if (offset < text.length) nodes.push(plainText(text.slice(offset)));
  return <p>{nodes.length ? nodes : plainText(text)}</p>;
}
