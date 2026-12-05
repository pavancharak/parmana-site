import { Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { bookingUrl, inquiryUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Contact Parmana Systems about enforcing human authority in an enterprise workflow, a partnership or a research collaboration.",
  "/contact",
);

const inquiries = [
  {
    title: "Enterprise inquiry",
    text: "You run a workflow where an AI agent or software would act for you, such as refunds, payments or changes to records, and want to know how the approval for each action would be enforced.",
  },
  {
    title: "Partnership inquiry",
    text: "You build or operate systems that agents call, or work with organizations that do, and want to explore how Parmana would connect to your stack.",
  },
  {
    title: "Research collaboration",
    text: "You work on access control, record keeping, human review or verifiable execution, and want to discuss the papers or the open questions.",
  },
];

const nextSteps = [
  "Choose the type of inquiry and describe the workflow where an agent or system would act.",
  "Book a call to walk through it: who grants authority, what is enforced, where approval sits and what the record would show.",
  "Leave with a clear view of what is covered today and what is not.",
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Talk to Parmana Systems about enforcing human authority."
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
          Tell us about the workflow. We will talk about where its authority, limits and approvals sit, and what enforcing them before release would record.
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
              title="Describe the workflow."
              text={
                <>
                  <p>Use our inquiry survey to describe the workflow. It opens in a new tab.</p>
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
