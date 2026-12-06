import { Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { bookingUrl, inquiryUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Contact Parmana about delegated authority enforcement and execution evidence for AI agents, or a partnership.",
  "/contact",
);

const inquiries = [
  {
    title: "Enterprise query",
    text: "You want AI agents to handle a task, such as refunds, payments or changes to records, and want to know how each action would stay within its delegated authority and be recorded.",
  },
  {
    title: "Partnership query",
    text: "You build software that AI uses, or work with companies that do, and want to see how Parmana would fit.",
  },
  {
    title: "Research query",
    text: "You work on access control, record keeping or human review, and want to discuss delegated authority and execution evidence.",
  },
  {
    title: "Pilot program query",
    text: "You want to try delegated authority enforcement on one real workflow before deciding anything more widely.",
  },
];

const nextSteps = [
  "Choose the type of inquiry and describe the task.",
  "Book a call to walk through it: the authority, the boundary and the evidence.",
  "Leave with a clear view of what is covered today and what isn’t.",
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Which action would you want your AI agents to keep within its delegated authority?"
        actions={
          <>
            <a className="button button-primary" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
              Start an inquiry <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="button button-ghost" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Book a call <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </>
        }
      >
        <p>
          Tell us about one task. We’ll talk about the authority to delegate, where the boundary would sit, and what the signed record would show.
        </p>
      </Hero>

      <Section tone="light" label="Types of inquiry">
        <SectionHeading eyebrow="Inquiries" title="Which conversation is yours?" />
        <ul className="rule-list">
          {inquiries.map((i) => (
            <li key={i.title}>
              <p className="rule-item-title">{i.title}</p>
              <p className="rule-item-text">{i.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="Next steps">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="Next steps" title="What would happen next?" />
          </div>
          <ol className="steps-ordered">
            {nextSteps.map((s) => (
              <li key={s}>
                <p>{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="light" id="inquiry" label="Start an inquiry">
        <div className="contact-layout">
          <div>
            <SectionHeading
              eyebrow="Send an inquiry"
              title="What would you want checked?"
              text={
                <>
                  <p>Use our inquiry survey to describe the task. It opens in a new tab.</p>
                  <p>Do not include customer personal data in the survey.</p>
                </>
              }
            />
            <a
              className="button button-primary"
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: "var(--space-4)" }}
            >
              Open the inquiry survey <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
