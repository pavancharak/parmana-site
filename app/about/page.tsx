import Image from "next/image";
import { CtaRow, BookCallButton, PageHero, Section } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "About",
  "Parmana is building infrastructure that makes autonomous business execution accountable to the authority the business has granted.",
  "/about",
);

const team = [
  { name: "Pavan Dev Singh Charak", photo: "/team/pavan-charak.png", linkedin: "https://www.linkedin.com/in/pavancharak/" },
  {
    name: "Mohinder Singh Charak",
    photo: "/team/mohinder-singh-charak.png",
    linkedin: "https://www.linkedin.com/in/mohinder-singh-charak-b246bb346/",
  },
];

const principles = [
  { title: "The business decides", text: "Parmana does not decide what an agent should do. The business sets the rules, limits and approvals." },
  { title: "Claims match the build", text: "We describe only what is implemented and tested, and label what is not yet built." },
  { title: "Evidence over assurance", text: "A record anyone can verify is worth more than a promise that the system behaved." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Building the infrastructure for businesses to operate confidently with AI.">
        <p>
          As AI moves from assisting people to executing business operations, businesses need a reliable way to keep
          their decisions in control.
        </p>
      </PageHero>

      <Section title="Our mission">
        <p className="lede">
          Parmana is building infrastructure to make autonomous execution accountable to business authority. Businesses
          should not have to replace their systems to give AI real work.
        </p>
        <ul className="card-grid card-grid--3">
          {principles.map((p) => (
            <li key={p.title} className="card">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="tint" title="Where we are" intro="Parmana is at prototype stage. It has not run at production volume, and it has not had an independent security audit.">
        <p className="small muted">The <a href="/technology">Technology page</a> lists what is built, tested and live.</p>
      </Section>

      <section id="team" className="section" aria-labelledby="team-title">
        <div className="wrap">
          <header className="section-head">
            <p className="eyebrow">Team</p>
            <h2 id="team-title">Started by a father and son.</h2>
            <p className="lede">Mohinder Singh Charak and Pavan Dev Singh Charak started Parmana in February 2024.</p>
          </header>
          <ul className="card-grid card-grid--2">
            {team.map((m) => (
              <li key={m.name} className="card person">
                <Image src={m.photo} alt={`Photograph of ${m.name}`} width={64} height={64} />
                <div>
                  <h3>{m.name}</h3>
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <span aria-hidden="true">↗</span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <CtaRow>
            <BookCallButton label="Connect With Us" />
          </CtaRow>
        </div>
      </section>
    </>
  );
}
