import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { ApprovalRecordMockup } from "../components/Diagrams";
import { docsUrl, githubUrl } from "../lib/site";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Platform",
  "What the Parmana platform does today: clear rules, approvals for one action, checks before anything runs, and records anyone can check, with limits stated.",
  "/platform",
);

// Status labels are used consistently: only "Available" items are in the current build.
const modules = [
  {
    title: "Clear rules",
    status: "Available",
    text: "Write down what each action may do, up to what amount, and when a named person must approve it. Rules are dated, and a change needs one person to propose it and a different person to approve it.",
  },
  {
    title: "Limited permissions for AI systems",
    status: "Available, optional",
    text: "Give one AI system one permission, with limits and an end date. Permissions are optional for each rule, and no sample rule requires one yet.",
  },
  {
    title: "Checking what was asked",
    status: "Available",
    text: "Each request is checked against its rule and the details supplied with it. An AI system cannot get an action allowed just by stating facts. Each check is recorded before the action runs.",
  },
  {
    title: "Checks before anything runs",
    status: "Available",
    text: "Rules are checked in a fixed order, and the first rule that applies decides. A request no rule covers is stopped. If something cannot be checked, it is stopped too.",
  },
  {
    title: "Approvals for one action",
    status: "Available",
    text: "Where a rule needs sign-off, the action waits for a trusted person to approve it. The approval covers one action on one item, and can be used once.",
  },
  {
    title: "Controlled release",
    status: "Available",
    text: "Each approved action gets a single, time-limited go-ahead. Passwords for your business systems stay inside Parmana on the paths it supports. An operator can switch off new actions in an emergency. This is off unless it is turned on.",
  },
  {
    title: "Records anyone can check",
    status: "Available",
    text: "Records of decisions and actions can be checked with a public key, without relying on Parmana. A replay tool re-runs a recorded decision with the details it was made on.",
  },
];

const notYet = [
  {
    title: "AI systems that contact your software directly",
    text: "Parmana checks only the actions that go through it. An AI system that contacts one of your systems directly is not checked yet.",
  },
  {
    title: "One shared list of used approvals across several servers",
    text: "The check that stops an approval being used twice works on one server. Across several servers, they need a shared list, which has to be set up.",
  },
  {
    title: "Judging what an AI system writes",
    text: "Parmana limits what an AI system can do. It does not read or judge the text the system produces.",
  },
  {
    title: "Protection if the server itself is taken over",
    text: "Anyone who gets into the server’s settings can still read the passwords for your business systems.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <Hero
        eyebrow="Platform"
        title="What Parmana does, and what it does not yet do."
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
          Clear rules, an approval for each action, a check before anything runs, and a record anyone can check. Each feature shows whether it is available today, and the gaps are listed, so you can plan around them.
        </p>
      </Hero>

      <Section tone="light" label="Features">
        <SectionHeading eyebrow="Features" title="Seven features, each with its status." />
        <ol className="rule-list" aria-label="Platform features">
          {modules.map((m) => (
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

      <Section tone="soft" label="What a record looks like">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <SectionHeading
              eyebrow="The record"
              title="Each action leaves a record that names the approval behind it."
              text={
                <p>
                  The record ties together the request, the rule that applied, the approval and the result reported back, so you can see that the approval matches the action that ran.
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
          title="Documentation, code and tools to connect your systems."
          text={
            <p>
              The platform comes with developer documentation, a library for common programming languages and a command-line tool. The code is open source under the Apache 2.0 license.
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
          eyebrow="Limits and gaps"
          title="What the platform does not cover yet."
          text="These are stated plainly, so you never assume a path is protected when it is not."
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
        heading="Check your task against the platform, honestly."
        text="Tell us which paths your AI systems use. We will show which ones pass through Parmana today, and which do not."
      />
    </>
  );
}
