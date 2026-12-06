import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { ApprovalRecordMockup } from "../components/Diagrams";
import { docsUrl, githubUrl } from "../lib/site";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Product",
  "What Parmana does today: clear rules, one approval per action, checks before anything runs, and records anyone can check. Limits stated.",
  "/platform",
);

// Status labels are used consistently: only "Available" items are in the current build.
const features = [
  {
    title: "Clear rules",
    status: "Available",
    text: "Write down what each action can do, up to what amount, and who must approve it. Rule changes are dated, and one person proposes them while a different person approves them.",
  },
  {
    title: "Limited permissions for AI",
    status: "Available, optional",
    text: "Give each AI system only the permissions it needs, with limits and an end date. You choose which rules use this.",
  },
  {
    title: "Checks on each request",
    status: "Available",
    text: "Every request is checked against its rule and the details given with it. An AI can’t get an action allowed just by saying so. Each check is recorded before the action runs.",
  },
  {
    title: "Stopped if unclear",
    status: "Available",
    text: "If no rule covers a request, it is stopped. If something can’t be checked, it is stopped too.",
  },
  {
    title: "Approvals for one action",
    status: "Available",
    text: "Where a rule needs sign-off, the action waits for a trusted person. The approval covers one action on one item, and can be used once.",
  },
  {
    title: "Controlled release",
    status: "Available",
    text: "Each approved action gets a one-time go-ahead that expires. System passwords stay inside Parmana on the paths we support, so the AI never sees them. You can pause all new actions in an emergency.",
  },
  {
    title: "Records anyone can check",
    status: "Available",
    text: "Records of decisions and actions can be checked without relying on us. You can also re-check a past decision against the details it was made on.",
  },
];

const notYet = [
  {
    title: "AI that contacts your software directly",
    text: "We check only actions that go through Parmana. An AI that contacts one of your systems directly isn’t checked yet.",
  },
  {
    title: "Several servers at once",
    text: "Stopping an approval from being used twice works on one server. Across several servers, it needs a shared list, which has to be set up.",
  },
  {
    title: "Judging what an AI writes",
    text: "Parmana limits what an AI can do. It doesn’t read or judge the text the AI produces.",
  },
  {
    title: "A taken-over server",
    text: "Anyone who gets into the server’s settings can still read the passwords for your business systems.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <Hero
        eyebrow="Product"
        title="What should happen when an action no longer matches the approval?"
        actions={
          <>
            <a className="button button-primary" href="/contact">Talk to us</a>
            <a className="button button-ghost" href={docsUrl} target="_blank" rel="noopener noreferrer">
              Developer guide <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </>
        }
      >
        <p>
          Clear rules, one approval per action, a check before anything runs, and a record anyone can check. Each feature shows its status, and the gaps are listed, so you can plan around them.
        </p>
      </Hero>

      <Section tone="light" label="Features">
        <SectionHeading eyebrow="Features" title="What does it do today, and what doesn’t it yet?" />
        <ol className="rule-list" aria-label="Product features">
          {features.map((m) => (
            <li key={m.title}>
              <div>
                <p className="rule-item-title">{m.title}</p>
                <span className={m.status.startsWith("Available") ? "tag" : "tag tag-muted"} style={{ marginTop: "var(--space-3)" }}>
                  {m.status}
                </span>
              </div>
              <p className="rule-item-text">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="What counts as approval">
        <SectionHeading
          eyebrow="What counts as approval"
          title="A click is not an approval."
          text={
            <p>
              A yes or no button only records a choice. Parmana accepts an approval only when it does all three of these things:
            </p>
          }
        />
        <ul className="checklist">
          <li>It names one exact action: the item, the amount and the account.</li>
          <li>It comes from a trusted person who is allowed to approve that action.</li>
          <li>It is checked again when the action runs, and it can be used once.</li>
        </ul>
        <p className="section-copy" style={{ marginTop: "var(--space-5)" }}>
          If the action changes after it was approved, Parmana stops it.
        </p>
      </Section>

      <Section tone="soft" label="What a record looks like">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <SectionHeading
              eyebrow="The record"
              title="Could you show which approval an action came from?"
              text={
                <p>
                  The record ties together the request, the rule that applied, the approval and the result, so you can see the approval matched the action that ran.
                </p>
              }
            />
          </div>
          <ApprovalRecordMockup />
        </div>
      </Section>

      <Section tone="dark" label="For developers">
        <SectionHeading
          eyebrow="For developers"
          title="How would your systems connect?"
          text={
            <p>
              Our developer guide explains how to connect your systems. The code is open source under the Apache 2.0 license.
            </p>
          }
        />
        <div className="cta-row" style={{ marginTop: 0 }}>
          <a className="button button-light" href={docsUrl} target="_blank" rel="noopener noreferrer">
            Read the developer guide <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a className="button button-ghost-light" href={githubUrl} target="_blank" rel="noopener noreferrer">
            View the code <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </Section>

      <Section tone="light" label="Not yet covered">
        <SectionHeading
          eyebrow="Not yet"
          title="What would still get past it?"
          text="We state these plainly, so you never assume a path is protected when it isn’t."
        />
        <ul className="rule-list">
          {notYet.map((n) => (
            <li key={n.title}>
              <div>
                <p className="rule-item-title">{n.title}</p>
                <span className="tag tag-warn" style={{ marginTop: "var(--space-3)" }}>Not yet</span>
              </div>
              <p className="rule-item-text">{n.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CallToAction
        heading="Check your task against the product, honestly."
        text="Tell us which paths your AI uses. We’ll show which ones go through Parmana today, and which don’t."
      />
    </>
  );
}
