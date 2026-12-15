import { HeroPanel } from "../components/HeroPanel";
import { Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { bookingUrl, demoRequestMailto, inquiryUrl } from "../lib/site";
import { ContactForm } from "../components/ContactForm";

export const metadata = pageMetadata(
  "Contact: discuss a pilot",
  "Discuss a pilot, a partnership, a research collaboration or a technical question about delegated business authority with Parmana Systems.",
  "/contact",
);

const inquiries = [
  {
    title: "Pilot",
    text: "You want an AI agent to handle one task, such as refunds or vendor payments, and want to try authority enforcement on that one workflow before deciding anything more widely.",
  },
  {
    title: "Enterprise",
    text: "You are a business leader, compliance lead or technology decision-maker, and want to know how each action would stay within its delegated authority and be recorded.",
  },
  {
    title: "Partnership",
    text: "You build software that AI agents use, or serve businesses that do, and want to see how Parmana would fit.",
  },
  {
    title: "Research or development",
    text: "You work on access control, record keeping or human review, or you are a developer who wants to read the code or contribute.",
  },
];

const nextSteps = [
  "Choose the type of inquiry and describe the task, without customer personal data.",
  "Book a call to walk through the authority, the boundary and the evidence for that task.",
  "Leave with a clear view of what is covered today and what is not.",
];

const heroVisual = (
  <HeroPanel
    caption="Four kinds of conversation"
    items={[
      { label: "Pilot", note: "One workflow, one limit", tone: "highlight" },
      { label: "Enterprise", note: "Your authority across systems" },
      { label: "Partnership", note: "Agents and the software they use" },
      { label: "Research", note: "Access control, records and review" },
    ]}
  />
);

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Discuss a pilot." visual={heroVisual}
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
          Tell us about one task. We will talk about the authority to delegate, where the boundary would sit, and what the signed record would show.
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
          <SectionHeading eyebrow="Next steps" title="What happens next?" />
          <ol className="steps-ordered">
            {nextSteps.map((s) => (
              <li key={s}>
                <p>{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="light" label="Send an inquiry" id="inquiry">
        <SectionHeading
          eyebrow="Send an inquiry"
          title="Tell us about the workflow."
          text={<p>Fields marked as required are needed to reply. Do not include customer personal data.</p>}
        />
        <div className="grid-2">
          <ContactForm />
          <aside className="contact-aside">
            <p className="eyebrow">Prefer another route?</p>
            <p className="body-text">Open the inquiry survey, which asks the same questions in a different format.</p>
            <a className="button button-ghost" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
              Open the inquiry survey <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <p className="body-text" style={{ marginTop: "var(--space-4)" }}>You can also book a call directly.</p>
            <a className="button button-ghost" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Book a call <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </aside>
        </div>
      </Section>
    </>
  );
}
