import { PageHero, Section, SectionHead } from "../components/ui";
import { pageMetadata } from "../lib/metadata";
import { bookingUrl, inquiryUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Discuss your use case with Parmana Systems: book a call, or send a short enquiry about one workflow where business decisions must hold at the point of action.",
  "/contact",
);

const bring = [
  "The one action your system takes, or will take, such as a refund, a payment or a record change.",
  "The business rule that governs it: the limit, the condition, or the approval that must exist.",
  "The systems the action touches, and whether an agent or another automated system proposes it.",
  "Your role: business owner, risk or operations, or technical lead.",
];

const outcomes = [
  "A clear view of which decision would be enforced, and where the check would sit.",
  "What the signed record would show for one example request.",
  "What is built today for that workflow, and what would need to be built.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Discuss your use case.">
        <p>
          Start with one workflow. We will talk through the decision, the boundary and the record it would leave, and
          be clear about what is built and what is not.
        </p>
      </PageHero>

      <Section label="Two ways to start">
        <div className="grid grid-2">
          <article className="card" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <h3>Book a call</h3>
            <p style={{ margin: 0 }}>
              Choose a time that suits you and bring one workflow, using the points below.
            </p>
            <div style={{ marginTop: "auto" }}>
              <a className="button button--primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
                Discuss Your Use Case <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </article>
          <article className="card" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <h3>Send a short enquiry</h3>
            <p style={{ margin: 0 }}>
              Describe the workflow in the enquiry survey. It opens in a new tab.
            </p>
            <div style={{ marginTop: "auto" }}>
              <a className="button button--ghost" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
                Open the enquiry survey <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </article>
        </div>
        <p className="note" style={{ marginTop: "1.5rem" }}>
          Do not include customer personal data in either route. Describe the workflow and its rules instead.
        </p>
      </Section>

      <Section tone="tint" label="What to bring">
        <div className="split">
          <div>
            <SectionHead eyebrow="Preparation" title="What to bring to the conversation." />
            <ul className="enquiry-list">
              {bring.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Outcome" title="What you leave with." />
            <ul className="enquiry-list">
              {outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
