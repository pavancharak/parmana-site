import Image from "next/image";
import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { bookingUrl, substackSurveyUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Research",
  "Parmana Systems research on keeping AI systems within the limits people set, checking their actions and keeping records anyone can review, with each paper’s status stated.",
  "/research",
);

// Published titles, statuses and thumbnails must stay exactly as they were published:
// the thumbnail images show the published titles.
const papers = [
  {
    title: "The Gap Between Ability and Permission: Why AI Agents Need Clear Limits",
    plain: "Being able to act is not the same as being allowed to",
    status: "Discussion draft, November 2026",
    thumb: "/research/authority-gap-thumb.png",
    summary:
      "An AI system can be able to do something without being allowed to. The paper argues that limits should be written down in advance, checked before each action, and recorded so someone can review them later.",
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
      "A way to write down what an AI may do, set clear limits and take that permission back when needed. Each important action is checked against those limits before it happens, and the approval is tied to that exact action. This approach is proposed and has not been tested yet.",
  },
  {
    title: "Beyond Valid Credentials: Clear Limits and Checkable Actions for AI Buying and Paying",
    plain: "Limits and checks for AI buying and paying",
    status: "Research draft v0.1, not reviewed by other researchers",
    thumb: "/research/agentic-commerce-thumb.png",
    summary:
      "A valid login shows that an AI system may use a service. It does not show that a particular purchase, supplier payment or refund was allowed. This draft applies the same approach to AI buying and paying. The proposed test has not been run.",
  },
];

// Research themes. None of these is presented as a finished result.
const themes = [
  {
    title: "From a person’s permission to a checked action",
    text: "How permission passes from a person to an AI system and then to the software it uses, and how the final action can be checked against what was allowed.",
    status: "Research theme",
  },
  {
    title: "Tamper-proof records of business actions",
    text: "Records of what was decided and what was done, that someone outside the system can check.",
    status: "Research theme",
  },
  {
    title: "Combining fixed rules with predictions",
    text: "How fixed rules and predictions can work together so that an uncertain prediction can never widen what an action is allowed to do. It can only narrow it.",
    status: "Research direction. No paper or result on this theme is published here yet.",
  },
  {
    title: "Keeping a person’s intent intact along the way",
    text: "How the purpose and limits of a human decision can stay attached as the request passes through AI systems, interfaces and software.",
    status: "Research direction. No paper or result on this theme is published here yet.",
  },
];

const meaning = [
  "Being able to do something is not the same as being allowed to. Write the limit down.",
  "Check each important action against the limit before it happens, not only afterwards.",
  "Keep a record that someone outside the system can check.",
];

const limits = [
  "A record shows what was checked. It does not show that the rules behind the check were right.",
  "These papers are drafts for discussion. No outside body has endorsed them.",
  "This is one way to keep control. It does not protect against every risk from AI.",
  "The drafts describe tests that have not been run yet. They report no results.",
];

export default function ResearchPage() {
  return (
    <>
      <Hero
        eyebrow="Research"
        title="How can a business keep AI systems within the limits it sets?"
        actions={
          <>
            <a className="button button-primary" href="#papers">Read the papers</a>
            <a className="button button-ghost" href="#themes">See the research themes</a>
          </>
        }
      >
        <p>
          We write about how a business can set limits for AI, check each action before it happens, and keep records others can review. Some pieces are drafts, shared to invite discussion rather than as settled findings.
        </p>
      </Hero>

      <Section tone="light" id="papers" label="Papers">
        <SectionHeading
          eyebrow="Papers"
          title="Four papers and drafts."
          text="Each entry shows its status as published. Drafts have not been reviewed by other researchers."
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
          text="Some themes are research directions. Each one says whether it has a published result."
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

      <Section tone="light" label="What this means for your business">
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
        heading="Talk through the open questions with us."
        text="If you work on access, record keeping or human review, we would be glad to discuss the papers and the open questions."
        primary={{ href: "/contact", label: "Propose a research collaboration" }}
        secondary={{ href: substackSurveyUrl, label: "Ask your questions here", external: true }}
      />
    </>
  );
}
