import { Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { bookingUrl, inquiryUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Contact Parmana about keeping AI within approved limits, a partnership or a research collaboration.",
  "/contact",
);

const inquiries = [
  {
    title: "Enterprise inquiry",
    text: "You want AI to handle a task, such as refunds, payments or changes to records, and want to know how each action would be checked.",
  },
  {
    title: "Partnership inquiry",
    text: "You build software that AI uses, or work with companies that do, and want to see how Parmana would fit.",
  },
  {
    title: "Research collaboration",
    text: "You work on access control, record keeping or human review, and want to discuss our papers.",
  },
];

const nextSteps = [
  "Choose the type of inquiry and describe the task.",
  "Book a call to walk through it: who approves, what is checked, and what the record would show.",
  "Leave with a clear view of what is covered today and what isn’t.",
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="What is one action your AI takes that you want to check?"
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
          Tell us about one task. We’ll talk about who approves it, what limits apply, and what the record would show.
        </p>
      </Hero>

      <Section tone="light" label="Types of inquiry">
        <SectionHeading eyebrow="Inquiries" title="Three kinds of conversation." />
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
            <SectionHeading eyebrow="Next steps" title="What happens after you get in touch." />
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
              title="Describe the task."
              text={
                <>
                  <p>Use our inquiry survey to describe the task. It opens in a new tab.</p>
                  <p>Do not include customer personal data in the survey.</p>
                </>
              }
            />
          </div>
          <div>
            <a className="button button-primary" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
              Open the inquiry survey <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
