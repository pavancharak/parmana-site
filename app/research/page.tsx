import type { Metadata } from "next";
import {
  CallToAction,
  PageIntro,
  SiteFooter,
  SiteHeader,
} from "../components/SiteChrome";

const title = "Research";
const description =
  "Research into explicit the limits set by the business, consistent permission checks and checked by someone outside the system record for AI agent actions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { standard: "/research" },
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
      "The Gap Between Ability and Permission: Why AI agents that act on their own Needs Limits It Cannot Overrule",
    status: "Discussion draft, November 2026",
    thumb: "/research/authority-gap-thumb.png",
    summary:
      "An AI can be able to do something without being allowed to do it. The paper argues that the limits should be written down in advance, checked by something other than the AI, check and stopd before the action happens, and recorded so they can be checked later.",
  },
  {
    title:
      "Beyond Trust But Verify: Why AI agents that act on their own Needs Proof It Can Be Checked",
    status: "Research paper, November 2026",
    thumb: "/research/beyond-trust-thumb.png",
    summary:
      "Checking how an AI usually behaves is not the same as controlling what it is allowed to do in a real system. The paper suggests keeping these two questions apart, and keeping proof that others can check.",
  },
  {
    title:
      "Giving AI Agents Clear Limits: A Model Whose Results Can Be Checked",
    status: "Research draft v0.1, not peer-reviewed",
    thumb: "/research/from-delegated-authority-thumb.png",
    summary:
      "A way to describe the limits given to an AI as a clear, bounded and revocable permission. Each important action is checked against it before it happens, and the approval is tied to that exact action so the result can be checked. The method is proposed, not yet tested.",
  },
  {
    title:
      "Beyond Valid Credentials: Clear Limits and Checkable Actions for AI Buying and Paying",
    status: "Research draft v0.1, not peer-reviewed",
    thumb: "/research/AI agent-commerce-thumb.png",
    summary:
      "A valid login shows that an AI may use a service. It does not show that a particular purchase, supplier payment or refund was allowed. This draft applies the same approach to AI buying and paying. The proposed test has not been run.",
  },
];

export default function ResearchPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro
        eyebrow="Research"
        title="How can what the business allows the agent to do be represented, check and stopd and independently checked?"
      >
        <p>
          We study how organizations can express the authority they delegate to AI agents, check actions the agent wants to take against that authority, and preserve record that can be checked independently.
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
                <h2 style={{ fontSize: "1.4rem" }}>{paper.title}</h2>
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
            <p className="eyebrow">Limits</p>
            <h2>What the research does not claim</h2>
          </div>
          <ul className="checklist">
            <li>
              A proof record shows what was checked. It does not show that the
              rules behind it were right.
            </li>
            <li>
              These papers are drafts for discussion. No outside body has
              endorsed them.
            </li>
            <li>
              This is one way to design control. It does not protect against
              every risk from AI.
            </li>
            <li>
              The drafts describe tests that have not been run yet. They report
              no results.
            </li>
          </ul>
        </div>
      </section>

      <CallToAction
        heading="Discuss the open questions."
        text="If you work on permissions, audit or AI human review, we would be glad to discuss the papers and the open questions."
      />
      <SiteFooter />
    </main>
  );
}
