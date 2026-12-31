import photo from "@/assets/cv-photo.jpg";
import styles from "./cv.module.css";

/**
 * The CV, rendered as HTML rather than an embedded PDF: iOS Safari shows only
 * the first page of an embedded PDF as a static image, and this document is two
 * pages. HTML is also selectable, indexable, reflows, and needs no JS.
 *
 * The page carries the photo and the primary download does not. That mismatch
 * is deliberate and both halves matter, so do not flatten it:
 *
 *   The page is a showcase on his own site, in a market where the photo is the
 *   convention. Nobody bins a portfolio page, and it is the one place the CV
 *   should look like its best self.
 *
 *   A download enters a company's hiring pipeline, which is where the
 *   discrimination-liability concern actually bites. The asymmetry is the safe
 *   direction: a recruiter who expects a photo and receives none notices
 *   nothing, while one who bins photographed CVs on policy would bin it.
 *
 * No phone number anywhere, and the address is the domain one. This markup is
 * public and served to crawlers, where noindex stops search engines and not
 * scrapers.
 *
 * Every string here is also in the PDFs. They are two copies of one source, so
 * a wording change belongs upstream and lands on both in the same release;
 * editing one side is the drift the port exists to prevent.
 */
export default function CvDocument() {
  return (
    <article className={styles.root} aria-label="Curriculum vitae">
      <header>
        <div className="head-grid">
          <div>
            <h2 className="name">
              Gavriel Mor<span className="stop">.</span>
            </h2>
            <p className="tagline">
              Senior Full-Stack Engineer · AI Products · Frontend Architecture ·
              Design Systems
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="photo"
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt="Gavriel Mor"
          />
        </div>
      </header>

      <div className="body">
        <aside className="rail">
          <section>
            <p className="label">Contact</p>
            <div className="contact">
              <div className="row">
                <span className="k">Location</span>
                <span className="v">Munich, Germany · EU citizen</span>
              </div>
              <div className="row">
                <span className="k">Email</span>
                <span className="v">
                  <a href="mailto:gavriel.mor@itsmor.com">
                    gavriel.mor@itsmor.com
                  </a>
                </span>
              </div>
              <div className="row">
                <span className="k">LinkedIn</span>
                <span className="v">
                  <a
                    href="https://linkedin.com/in/gavriel-mor"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    gavriel-mor
                  </a>
                </span>
              </div>
              <div className="row">
                <span className="k">GitHub</span>
                <span className="v">
                  <a
                    href="https://github.com/Gavriel-M"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Gavriel-M
                  </a>
                </span>
              </div>
              <div className="row">
                <span className="k">Portfolio</span>
                <span className="v">
                  <a href="https://www.itsmor.com">itsmor.com</a>
                </span>
              </div>
            </div>
          </section>

          <section className="stack">
            <p className="label">Stack</p>
            {STACK.map(([h, v]) => (
              <div className="grp" key={h}>
                <span className="h">{h}</span>
                <span className="v">{v}</span>
              </div>
            ))}
          </section>

          <section>
            <p className="label">Education</p>
            <div className="edu">
              <span className="t">Self-directed study</span>
              <span className="m">2022 – Oct 2023</span>
            </div>
            <div className="edu">
              <span className="t">Full-Stack Web Development</span>
              <span className="m">HackerU, Tel Aviv · 2021–2022</span>
            </div>
            <div className="edu">
              <span className="t">CS Foundations Coursework</span>
              <span className="m">
                Academic College of Tel Aviv-Yaffo · 2020–2021
              </span>
            </div>
          </section>

          <section>
            <p className="label">Languages</p>
            <div className="lang">
              <b>Hebrew</b>
              <span>Native</span>
            </div>
            <div className="lang">
              <b>English</b>
              <span>Native</span>
            </div>
            <div className="lang">
              <b>German</b>
              <span>A1–A2, learning</span>
            </div>
          </section>
        </aside>

        <main>
          <section>
            <h3 className="sec-title">Profile</h3>
            <p className="summary">
              Full-stack engineer on AI products: what a person sees while an AI
              agent works, the context the agent reads, and the services behind
              both. I came to engineering after a full-stack programme and
              self-directed study, and Logz.io, an observability company, was my
              first engineering job, in 2023. There I proposed and led its
              design system and was acting team lead for a quarter. I am now a
              senior engineer on OrionIQ, an agent platform that investigates
              production and acts on it, and I designed how its frontend ships
              inside Logz.io&apos;s main product. I orchestrate coding agents
              spec-first, and nothing reaches main without me.
            </p>
          </section>

          <section>
            <h3 className="sec-title">Experience</h3>
            <div className="job-head">
              <span className="co">Logz.io</span>
              <span className="when">Oct 2023 – present</span>
            </div>
            <p className="titleline">Full-Stack Web Developer</p>
            <p className="intro">
              Logz.io&apos;s observability platform holds customers&apos; logs,
              metrics and traces, and Cloud SIEM is its security product. Both
              run in two applications: the original, and a new one replacing it.
            </p>

            <div className="cluster">
              <div className="subhead">
                <span className="n">OrionIQ</span>
                <span className="dt">Jun 2026 – present</span>
              </div>
              <p className="subblock">
                OrionIQ inside the Logz.io platform · Oct 2026 – present
              </p>
              <ul className="bullets">
                <li>
                  <strong>
                    Led the move of OrionIQ from a separate application into the
                    platform
                  </strong>
                  , with a senior colleague as co-owner. Its pages first ran
                  there as one package, in late October 2026.
                </li>
                <li>
                  <strong>
                    Designed and owned its move to runtime delivery:
                  </strong>{" "}
                  the host application loads OrionIQ as hashed chunks from a CDN
                  under a versioned contract and falls back to the previous
                  build, then the package. Merged changes reach production in
                  about 30 minutes, where the old path took about a day just to
                  reach the host.
                </li>
                <li>
                  <strong>Tested the fallback before the full rollout:</strong>{" "}
                  a drill ran 11 cases on staging and repeated 4 in production,
                  and every forced failure ended in a fallback or a diagnostic
                  panel.
                </li>
                <li>
                  <strong>
                    Led the design and build of the platform&apos;s new landing
                    page:
                  </strong>{" "}
                  one field that searches dashboards, alerts, agents and chats
                  or asks OrionIQ, above a feed of the user&apos;s favourites.
                </li>
              </ul>
              <p className="subblock">Agentic engineering</p>
              <ul className="bullets">
                <li>
                  <strong>
                    Orchestrated this work as multi-agent programmes:
                  </strong>{" "}
                  a manager session that only dispatches, and workers on
                  parallel tracks that build from my specs. Only I merge to
                  main.
                </li>
                <li>
                  <strong>Set the verification their changes must pass:</strong>{" "}
                  fresh-context agent review of each branch, a bundle budget in
                  CI, and a canary in the host application that gates each
                  deploy.
                </li>
              </ul>
              <p className="subblock">Jun – Oct 2026</p>
              <ul className="bullets">
                <li>
                  <strong>Led the OrionIQ frontend:</strong> defined the token
                  and primitive structure of CosmIQ, its design system, with our
                  designer, whom I mentored into code, and brought each page
                  onto its components. New backend features came to me for their
                  interface.
                </li>
                <li>
                  <strong>
                    Extracted OrionIQ&apos;s chat into a package that a host
                    application embeds as a side panel.
                  </strong>{" "}
                  Publishing the packages unbundled cut the JavaScript a host
                  imports for the chat&apos;s trigger from 329 KB to 16 KB
                  gzipped.
                </li>
                <li>
                  <strong>
                    Built the thinking stream, the live view of an agent&apos;s
                    run:
                  </strong>{" "}
                  steps, nested sub-agents, tool calls and a pinned plan, so a
                  person can see when a run ended early and understand runs that
                  last up to 20 minutes.
                </li>
                <li>
                  <strong>
                    Proposed and built a free trial and a guided activation for
                    OrionIQ&apos;s marketplace of ready-made agents.
                  </strong>{" "}
                  Also built the public API that Logz.io&apos;s MCP server
                  needed to list them.
                </li>
              </ul>
            </div>

            <div className="cluster">
              <div className="subhead">
                <span className="n">Observability platform and Cloud SIEM</span>
                <span className="dt">Oct 2023 – May 2026</span>
              </div>
              <p className="subblock">As acting team lead · Mar – May 2026</p>
              <ul className="bullets">
                <li>
                  <strong>
                    Planned the application team&apos;s sprints and owned the
                    quarter&apos;s KPIs, capacity model and risk register.
                  </strong>{" "}
                  Took part in hiring a senior full-stack developer and the
                  team&apos;s next lead, onboarded both, and handed the team
                  over.
                </li>
                <li>
                  <strong>
                    Moved Cloud SIEM into the new application on my own
                    initiative, outside the quarter&apos;s plan.
                  </strong>{" "}
                  Wrote the plan and 16 of its 17 tickets, then built it in 15
                  reviewed pull requests: a second workspace for its pages,
                  released to all users in May 2026.
                </li>
                <li>
                  <strong>
                    Did the context engineering for the Kubernetes and APM
                    pages:
                  </strong>{" "}
                  distilled page data over the AI endpoint&apos;s 1 MB limit.
                </li>
              </ul>
              <p className="subblock">Oct 2023 – Feb 2026</p>
              <ul className="bullets">
                <li>
                  <strong>
                    Core contributor to Explore, the platform&apos;s log-search
                    page
                  </strong>
                  , where I built the first AI page context in 2024. In 2025
                  benchmarked OPFS against IndexedDB, then moved the query cache
                  to a Web Worker on OPFS, which gave Firefox users a persistent
                  cache and kept it available across tabs.
                </li>
                <li>
                  <strong>
                    Proposed LUI (Logz UI), the Logz.io design system, and led
                    its plan and architecture.
                  </strong>{" "}
                  Built its foundations and about 20 components, and led the UI
                  layer of the new application built on it. As the team moved
                  onto it, its share of the UI-library components in that
                  application&apos;s code rose from 6% to 62% in six months.
                  CosmIQ later branched from it.
                </li>
              </ul>
            </div>

            <p className="intro closing">
              <strong>Since 2023.</strong> 50+ design docs, plans and proposals
              · 1,200+ pull requests merged, about half of them since June 2026
            </p>
          </section>
        </main>
      </div>
    </article>
  );
}

const STACK: [string, string][] = [
  ["Core", "TypeScript, JavaScript, Node.js, HTML, CSS"],
  [
    "Backend",
    "services and REST APIs, Prisma and SQL, OpenSearch, RBAC (AWS Verified Permissions), Python, some Java and Kotlin",
  ],
  [
    "AI",
    "LLM integration (AWS Bedrock), agent context and memory, MCP tooling, usage metering",
  ],
  [
    "Frontend",
    "React, TanStack (Query, Router, Table, Virtual), Emotion, xstyled, Storybook, Zod, Vite",
  ],
  [
    "Architecture",
    "micro-frontends, runtime loading, CDN delivery, feature-flag rollouts, design systems, monorepos, web performance (Web Workers, OPFS)",
  ],
  [
    "Data and editors",
    "ECharts, Perses, Highcharts, Monaco (PromQL editor), virtualized tables",
  ],
  [
    "Testing and CI",
    "Jest, Vitest, React Testing Library, Playwright, Puppeteer, Docker, GitHub Actions",
  ],
  [
    "Agentic engineering",
    "Claude Code, Cursor, Orca, multi-agent orchestration, context engineering, agent skills, CI gates",
  ],
];
