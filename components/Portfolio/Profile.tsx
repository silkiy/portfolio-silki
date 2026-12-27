import Image from "next/image";
import Link from "next/link";
import { experienceData } from "@/data/experienceData";
import { achievementsData } from "@/data/achievementsData";
import Activity from "./Activity";

const credentials = [
  ["Blockchain Basics", "Cyfrin Updraft", "Sep 2025"],
  ["Learn OpenUSD: Model Kinds", "NVIDIA", "Aug 2025"],
  ["AI on Jetson Nano", "NVIDIA", "Aug 2025"],
  ["SKD (Sekolah Kedinasan)", "Badan Kepegawaian Negara", "Aug 2025"],
  ["DOT Competency", "DOT Indonesia", "May 2025"],
  ["UKK Fullstack Developer", "SMK Telkom Malang", "Mar 2025"],
  ["Rapid Developer", "Mendix", "Dec 2024"],
  ["Code Olympiad, 2nd Place", "Coding Bee Academy", "Jan 2023"],
  ["Junior Mobile Programmer", "Telkom Indonesia", "Certified"],
];

export default function Profile() {
  return (
    <section
      id="resume"
      className="profile-section"
      aria-labelledby="profile-title"
    >
      <div className="page-width">
        <p className="section-label">02 / A little about me</p>
        <div className="profile-introduction">
          <figure className="profile-portrait">
            <Image
              src="/images/wildan-silki-profile.jpeg"
              alt="Wildan Silki"
              width={720}
              height={900}
              sizes="(max-width: 760px) 70vw, 28vw"
            />
            <figcaption>
              Wildan Silki
              <br />
              <span>Engineer. Learner. Maker.</span>
            </figcaption>
          </figure>
          <div className="profile-copy">
            <h2 id="profile-title">
              A little
              <br />
              <span>about me.</span>
            </h2>
            <p>
              I’m Wildan, a software engineer based in Indonesia. I enjoy
              working across backend systems, web platforms, and mobile apps,
              turning everyday workflows into software people can use.
            </p>
            <p>
              My work includes agricultural data tools for Tani Cerdas, water
              management features for MaYPI Platform, and backend APIs for MIT
              Profiling during my internship at Merkle Innovation. I’ve also
              built Flutter apps for attendance, face recognition, and football
              academy management.
            </p>
            <p>
              Beyond web and mobile, I’ve explored Ethereum smart contracts,
              token and NFT projects, and C++ and OpenGL plugins for Resolume.
              I’ve also tried 3D modelling, game development, AI tools, and
              low-code workflows, learning by building small experiments.
            </p>
            <p>
              Alongside development, I’ve taken part in technology research
              through HMSI UISI and capital-market research and educational
              activities at GIBEI. These experiences connect my interests in
              building software, working with data, and sharing what I learn.
            </p>
            <div className="cv-links">
              <span>My résumé</span>
              <a
                href="https://drive.google.com/uc?export=download&id=1OUHaIYZJNzc1KJzqDyXhOR-MwzyMGDIl"
                target="_blank"
                rel="noopener noreferrer"
              >
                English <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://drive.google.com/uc?export=download&id=14ddCHUi8tE8dO4NLa1LViVrDp4iOJgd8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Indonesia <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
        <div id="skills" className="practice-list">
          <h3>My working materials</h3>
          <p>TypeScript, Node.js, Next.js, React, PostgreSQL</p>
          <p>Solidity, Rust, Hardhat</p>
          <p>Flutter, Dart, Firebase</p>
          <p>C++, OpenGL, Resolume, Blender</p>
        </div>
        <div id="experience" className="experience-block">
          <h3>Along the way</h3>
          <div>
            {Object.values(experienceData).map((experience) => (
              <Link
                className="experience-row"
                href={`/experience/${experience.slug}`}
                key={experience.slug}
              >
                <span className="experience-period">
                  {experience.period.split(" · ")[0]}
                </span>
                <span>
                  <strong>{experience.role.split(" — ")[0]}</strong>
                  <span>{experience.company}</span>
                </span>
                <span className="row-indicator" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="profile-archive">
          <details className="disclosure" id="education">
            <summary>
              <span>Education &amp; credentials</span>
              <span className="disclosure-sign" aria-hidden="true" />
            </summary>
            <div className="archive-content">
              <h3>Education</h3>
              <ul className="plain-list">
                <li>
                  <strong>Universitas Internasional Semen Indonesia</strong>
                  <span>Information Technology · 2025 to present</span>
                </li>
                <li>
                  <strong>SMK Telkom Malang</strong>
                  <span>Software Engineering · 2022 to 2025</span>
                </li>
                <li>
                  <strong>SMPN 3 Tulungagung</strong>
                  <span>2019 to 2022</span>
                </li>
              </ul>
              <h3 id="licenses">Licenses &amp; certifications</h3>
              <ul className="credential-list">
                {credentials.map(([title, issuer, date]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{issuer}</span>
                    <span>{date}</span>
                  </li>
                ))}
              </ul>
              <h3 id="activities">Training &amp; workshops</h3>
              <ul className="plain-list">
                <li>
                  <strong>Cyber Security Awareness</strong>
                  <span>Telkom Indonesia &amp; Telkom Schools · Jun 2024</span>
                </li>
                <li>
                  <strong>Indie Game Ignite, COMPFEST 15</strong>
                  <span>Universitas Indonesia &amp; Agate · Oct 2023</span>
                </li>
                <li>
                  <strong>
                    MANIAC XII Competition &amp; Game Concept Workshop
                  </strong>
                  <span>Universitas Surabaya · Aug 2023</span>
                </li>
                <li>
                  <strong>Virtual Trading Competition 2026</strong>
                  <span>
                    Indonesia Stock Exchange &amp; IDX Mobile · Sep 2026
                  </span>
                </li>
                <li>
                  <strong>Modular Low-Code Design</strong>
                  <span>Merkle Academy &amp; Mendix · Oct 2025</span>
                </li>
              </ul>
            </div>
          </details>
          <details className="disclosure" id="achievements">
            <summary>
              <span>Milestones &amp; recognition</span>
              <span className="disclosure-sign" aria-hidden="true" />
            </summary>
            <div className="archive-content">
              {Object.values(achievementsData).map((achievement) => (
                <Link
                  href={`/achievements/${achievement.slug}`}
                  className="archive-link"
                  key={achievement.slug}
                >
                  <span>{achievement.title.split(" — ").join(": ")}</span>
                  <span>{achievement.date}</span>
                </Link>
              ))}
            </div>
          </details>
          <Activity />
        </div>
      </div>
    </section>
  );
}
