import Image from "next/image";
import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { bookingUrl, substackSurveyUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Research",
  "Parmana Systems research on enforcing human authority over AI agents, verifiable execution and intent preservation, with each paper’s publication status stated.",
  "/research",
);

// Papers are reproduced exactly as they were published, including their status labels and titles.
// The published titles must stay as they are, because the thumbnails show them.
const papers = [
  {
    title: "The Gap Between Ability and Permission: Why AI Agents Need Clear Limits",
    plain: "Being able to act is not the same as being allowed to",
    status: "Discussion draft, November 2026",
    thumb: "/research/authority-gap-thumb.png",
    summary:
      "An AI can be able to do something without being allowed to do it. The paper argues that limits should be written down in advance, checked before each action, and recorded so someone can review them later.",
  },
  {
    title: "Beyond Trust But Verify: How Others Can Check What an AI Agent Did",
    plain: "How others can check what an AI did",
    status: "Research paper, November 2026",
    thumb: "/research/beyond-trust-thumb.png",
    summary:
      "Checking how an AI usually behaves is not the same as controlling what it is allowed to do in a real system. The paper keeps these two questions apart and keeps proof that others can check.",
  },
  {
    title: "Giving AI Agents Clear Limits: A Model Whose Results Can Be Checked",
    plain: "Setting limits for AI that others can check",
    status: "Research draft v0.1, not reviewed by other researchers",
    thumb: "/research/from-delegated-authority-thumb.png",
    summary:
      "A way to write down what an AI may do, set clear limits and take that permission back when needed. Each important action is checked against those limits before it happens. The approval is tied to that exact action, so the result can be checked. This approach is proposed and has not been tested yet.",
  },
  {
    title: "Beyond Valid Credentials: Clear Limits and Checkable Actions for AI Buying and Paying",
    plain: "Limits and checks for AI buying and paying",
    status: "Research draft v0.1, not reviewed by other researchers",
    thumb: "/research/agentic-commerce-thumb.png",
    summary:
      "A valid login shows that an AI may use a service. It does not show that a particular purchase, supplier payment or refund was allowed. This draft applies the same approach to AI buying and paying. The proposed test has not been run.",
  },
];
const themes = [
  {
    title: "From delegated authority to verifiable execution",
    text: "How authority passes from a person to an agent and then to a system, and how the final action can be checked against the authority that was delegated.",
    status: "Research theme",
  },
  {
    title: "Cryptographic evidence for business-system execution",
    text: "Signed, tamper-evident records of what was decided and what was released, that someone outside the system can check.",
    status: "Research theme",
  },
  {
    title: "Monotonic fusion of deterministic and probabilistic assessments",
    text: "How fixed rules and probabilistic assessments can be combined so that an uncertain assessment cannot widen what an action is allowed to do. It only narrows it.",
    status: "Research direction. No paper or result on this theme is published here yet.",
  },
  {
    title: "Intent preservation across autonomous systems",
    text: "How the purpose and constraints of a human decision can stay attached as an instruction passes through agents, APIs and applications.",
    status: "Research direction. No paper or result on this theme is published here yet.",
  },
];

const meaning = [
  "Human approval should bind to one action. A grant that is not enforced proves little.",
  "Check each important action against its grant before it runs, not only afterwards.",
  "Keep a record that someone outside the system can check.",
];

const limits = [
  "A record shows what was checked. It does not show that the rules behind the check were right.",
  "These papers are drafts for discussion. No outside body has endorsed them.",
  "This is one way to design control. It does not protect against every risk from AI.",
  "The drafts describe tests that have not been run yet. They report no results.",
];

export default function ResearchPage() {
  return (
    <>
      <Hero
        eyebrow="Research"
        title="How can human authority be enforced when AI agents act?"
        actions={
          <>
            <a className="button button-primary" href="#papers">Read the papers</a>
            <a className="button button-ghost" href="#themes">See the research themes</a>
          </>
        }
      >
        <p>
          Parmana Systems writes on how a business can enforce human authority over AI agents: writing limits down, binding each approval to one action, checking it before release, and keeping records others can review. Some pieces are drafts, shared to invite discussion rather than as settled findings.
        </p>
      </Hero>

      <Section tone="light" id="papers" label="Papers">
        <SectionHeading
          eyebrow="Papers"
          title="Four papers and drafts."
          text="Each entry gives its status as published. Drafts have not been reviewed by other researchers."
        />
        <div className="grid-2">
          {papers.map((paper) => (
            <article className="card paper" key={paper.title}>
              <Image
                className="paper-thumb"
                src={paper.thumb}
                alt={`First page of the paper: ${paper.title}`}
                width={640}
                height={480}
                unoptimized
              />
              <p className="tag tag-muted" style={{ justifySelf: "start" }}>{paper.status}</p>
              <h2 className="paper-title">{paper.plain}</h2>
              <p className="paper-published">Published title: {paper.title}</p>
              <p className="body-text">{paper.summary}</p>
              <p className="small">
                Full text on request:{" "}
                <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                  book a call<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                .
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="soft" id="themes" label="Research themes">
        <SectionHeading
          eyebrow="Research themes"
          title="The questions behind the work."
          text="Some themes are research directions. Each one states whether it has a published result."
        />
        <ul className="theme-list rule-list">
          {themes.map((t) => (
            <li key={t.title}>
              <p className="rule-item-title">{t.title}</p>
              <p className="rule-item-text">{t.text}</p>
              <p><span className="tag tag-muted">{t.status}</span></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light" label="For business readers">
        <div className="grid-2">
          <div>
            <p className="eyebrow">For business readers</p>
            <h2 className="h2">What this research means for your business</h2>
          </div>
          <ul className="checklist">
            {meaning.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="soft" label="What the research does not claim">
        <div className="grid-2">
          <div>
            <p className="eyebrow">Limits</p>
            <h2 className="h2">What the research does not claim</h2>
          </div>
          <ul className="checklist">
            {limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </Section>

      <CallToAction
        heading="Discuss the open questions."
        text="If you work on access, record keeping or human review, we would be glad to talk through the papers and the open questions."
        primary={{ href: "/contact", label: "Propose a research collaboration" }}
        secondary={{ href: substackSurveyUrl, label: "Ask your questions here", external: true }}
      />
    </>
  );
}
