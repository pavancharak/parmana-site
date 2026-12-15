import { HeroPanel } from "../components/HeroPanel";
import Image from "next/image";
import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { inquiryUrl } from "../lib/site";

export const metadata = pageMetadata(
  "About: why Parmana exists",
  "Why Parmana exists: the business authority problem, the founding thesis, the team, and The Authority Line, an invitation-only publication for research and discussion.",
  "/about",
);

const team = [
  {
    name: "Pavan Dev Singh Charak",
    role: "Son",
    photo: "/team/pavan-charak.png",
    linkedin: "https://www.linkedin.com/in/pavancharak/",
  },
  {
    name: "Mohinder Singh Charak",
    role: "Father",
    photo: "/team/mohinder-singh-charak.png",
    linkedin: "https://www.linkedin.com/in/mohinder-singh-charak-b246bb346/",
  },
];

const thesis = [
  "AI systems can now propose and carry out actions that used to need a person: refunds, payments, changes to records.",
  "Being able to act is not the same as being allowed to act. Businesses delegate authority, with limits and named owners. Software rarely enforces those limits when it acts.",
  "The business should be able to delegate more work without giving up the decisions behind it, and to show afterwards that each action stayed within what it delegated.",
];

const heroVisual = (
  <HeroPanel
    caption="From human decision to checkable execution"
    items={[
      { label: "Business decision", note: "The business defines what it delegates" },
      { label: "Delegated authority", note: "Explicit, versioned rules" },
      { label: "Enforced execution", note: "Checked before the action runs", tone: "highlight" },
      { label: "Verifiable evidence", note: "Anyone can check the record", tone: "ok" },
    ]}
  />
);

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About"
        title="Businesses should be able to delegate work to autonomous systems without surrendering their authority." visual={heroVisual}
      >
        <p>
          Parmana Systems builds the layer that makes delegated business authority enforceable when autonomous systems act on behalf of a business.
        </p>
      </Hero>

      <Section tone="light" label="Founding thesis">
        <SectionHeading
          eyebrow="The founding thesis"
          title="Access tells you who can act. It does not tell you what they were allowed to do."
          text={
            <>
              {thesis.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </>
          }
        />
      </Section>

      <Section tone="soft" label="Direction">
        <SectionHeading
          eyebrow="Direction"
          title="Enforce the authority, and keep the evidence."
          text={
            <>
              <p>
                Parmana is an early-stage prototype. The work now is to make delegated authority precise, to check it at the moment of execution, and to keep records that someone outside the business can verify.
              </p>
              <p>
                Parmana does not decide whether a rule is wise or lawful. It makes sure the rules the business set are the rules that were applied, and it keeps the evidence that shows it.
              </p>
            </>
          }
        />
      </Section>

      <Section tone="light" label="Team" id="team">
        <SectionHeading
          eyebrow="Team"
          title="The team behind Parmana"
          text={<p>Parmana is built by a father and son team: Mohinder Singh Charak, father, and Pavan Dev Singh Charak, son. Parmana was started in February 2024.</p>}
        />
        <div className="grid-2">
          {team.map((m) => (
            <div key={m.name} className="card person">
              <Image
                src={m.photo}
                alt={`Photo of ${m.name}`}
                width={160}
                height={160}
                unoptimized
                className="person-photo"
              />
              <p className="h3">{m.name}</p>
              <p className="body-text">{m.role}</p>
              <p className="body-text">
                <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="dark" label="The Authority Line" id="authority-line">
        <SectionHeading
          eyebrow="Research and publication"
          title="The Authority Line"
          text={
            <>
              <p>
                A private, invitation-only publication for research, technical discussion and contributions on delegated business authority. It is not openly accessible.
              </p>
              <p>How to join: submit an email address through the survey. Parmana reviews the request. Approved applicants receive an invitation.</p>
            </>
          }
        />
        <div className="cta-row">
          <a className="button button-light" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
            Request an invitation <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </Section>

      <CallToAction
        heading="Read the essay, or start a conversation."
        text="Whether you are a business leader, an engineer or a researcher, the question is the same: who decides what an AI system may do, and how is that checked?"
        primary={{ href: "/ai-will-change-human-work", label: "Read the essay" }}
        secondary={{ href: "/contact", label: "Contact Parmana" }}
      />
    </>
  );
}
