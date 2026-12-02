import type { Metadata } from "next";
import {
  CallToAction,
  PageIntro,
  SiteFooter,
  SiteHeader,
} from "../components/SiteChrome";

const title = "Research";
const description =
  "Research on setting clear limits for AI, checking each action and keeping records that others can review.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/research" },
  openGraph: {
    title,
    description,
    url: "/research",
    siteName: "Parmana",
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

const papers = [
  {
    title:
      "The Gap Between Ability and Permission: Why AI Agents Need Clear Limits",
    plain: "Being able to act is not the same as being allowed to",
    status: "Discussion draft, November 2026",
    thumb: "/research/authority-gap-thumb.png",
    summary:
      "An AI can be able to do something without being allowed to do it. The paper argues that limits should be written down in advance, checked before each action, and recorded so someone can review them later.",
  },
  {
    title:
      "Beyond Trust But Verify: How Others Can Check What an AI Agent Did",
    plain: "How others can check what an AI did",
    status: "Research paper, November 2026",
    thumb: "/research/beyond-trust-thumb.png",
    summary:
      "Checking how an AI usually behaves is not the same as controlling what it is allowed to do in a real system. The paper keeps these two questions apart and keeps proof that others can check.",
  },
  {
    title:
      "Giving AI Agents Clear Limits: A Model Whose Results Can Be Checked",
    plain: "Setting limits for AI that others can check",
    status: "Research draft v0.1, not reviewed by other researchers",
    thumb: "/research/from-delegated-authority-thumb.png",
    summary:
      "A way to write down what an AI may do, set clear limits and take that permission back when needed. Each important action is checked against those limits before it happens. The approval is tied to that exact action, so the result can be checked. This approach is proposed and has not been tested yet.",
  },
  {
    title:
      "Beyond Valid Credentials: Clear Limits and Checkable Actions for AI Buying and Paying",
    plain: "Limits and checks for AI buying and paying",
    status: "Research draft v0.1, not reviewed by other researchers",
    thumb: "/research/agentic-commerce-thumb.png",
    summary:
      "A valid login shows that an AI may use a service. It does not show that a particular purchase, supplier payment or refund was allowed. This draft applies the same approach to AI buying and paying. The proposed test has not been run.",
  },
];

const meaning = [
  "Being able to do something is not the same as being allowed to do it. Write the limit down.",
  "Check each important action against the limit before it happens, not only after.",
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
    <main>
      <SiteHeader />
      <PageIntro
        eyebrow="Research"
        title="How can a business set clear limits for AI and check what it does?"
      >
        <p>
          We write papers on how a business can set limits for AI, check each action before it happens and keep records that others can review. Some of these are drafts. They are shared to invite discussion, not as settled findings.
        </p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <div className="grid-2" style={{ marginTop: 0 }}>
            {papers.map((paper) => (
              <article className="card" key={paper.title}>
                {paper.thumb && (
                  <img
                    className="paper-thumb"
                    src={paper.thumb}
                    alt={`First page of ${paper.title}`}
                    width={640}
                  />
                )}
                <p className="eyebrow">{paper.status}</p>
                <h2 style={{ fontSize: "1.4rem" }}>{paper.plain}</h2>
                <p className="body" style={{ marginTop: 8, fontSize: "0.9rem" }}>
                  Published title: {paper.title}
                </p>
                <p className="body" style={{ marginTop: 14 }}>
                  {paper.summary}
                </p>
                <p className="body" style={{ marginTop: 14 }}>
                  Full text on request:{" "}
                  <a
                    href="https://cal.com/pavan-charak/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    book a call
                  </a>
                  .
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap split-text">
          <div>
            <p className="eyebrow">For business readers</p>
            <h2>What this research means for your business</h2>
          </div>
          <ul className="checklist">
            {meaning.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap split-text">
          <div>
            <p className="eyebrow">Limits</p>
            <h2>What the research does not claim</h2>
          </div>
          <ul className="checklist">
            {limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction
        heading="Discuss the open questions."
        text="If you work on access, record keeping or human review, we would be glad to talk through the papers and the open questions."
        secondary={{
          href: "https://parmanasystems.substack.com/survey/8509970?token=",
          label: "Ask your questions here ↗",
        }}
      />
      <SiteFooter />
    </main>
  );
}
