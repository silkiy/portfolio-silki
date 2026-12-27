import { MetadataRoute } from "next";
import { projectsData } from "@/data/projectsData";
import { experienceData } from "@/data/experienceData";
import { achievementsData } from "@/data/achievementsData";
import { blogData } from "@/data/blogData";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://wildansilki.xyz";

  const projectUrls: MetadataRoute.Sitemap = Object.keys(projectsData).map(
    (slug) => ({
      url: `${siteUrl}/projects/${slug}`,
      images: [`${siteUrl}${projectsData[slug].heroImage}`],
    }),
  );

  const experienceUrls: MetadataRoute.Sitemap = Object.keys(experienceData).map(
    (slug) => ({
      url: `${siteUrl}/experience/${slug}`,
      images: [`${siteUrl}/images/wildan-silki-profile.jpeg`],
    }),
  );

  const achievementUrls: MetadataRoute.Sitemap = Object.keys(
    achievementsData,
  ).map((slug) => ({
    url: `${siteUrl}/achievements/${slug}`,
    images: [`${siteUrl}${achievementsData[slug].image}`],
  }));

  const blogUrls: MetadataRoute.Sitemap = Object.keys(blogData).map((slug) => ({
    url: `${siteUrl}/blog/${slug}`,
    images: [
      `${siteUrl}/logo/wildan-silki-software-engineer-logo.png`,
      `${siteUrl}/images/wildan-silki-profile.jpeg`,
    ],
  }));

  return [
    {
      url: siteUrl,
      images: [
        `${siteUrl}/images/wildan-silki-profile.jpeg`,
        `${siteUrl}/logo/wildan-silki-software-engineer-logo.png`,
      ],
    },
    {
      url: `${siteUrl}/blog`,
      images: [`${siteUrl}/logo/wildan-silki-software-engineer-logo.png`],
    },
    {
      url: `${siteUrl}/llms.txt`,
    },
    {
      url: `${siteUrl}/llms-full.txt`,
    },
    ...projectUrls,
    ...experienceUrls,
    ...achievementUrls,
    ...blogUrls,
  ];
}
