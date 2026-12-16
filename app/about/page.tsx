import Link from "next/link";
import Image from "next/image";
import { CtaRow, PageHero, PrimaryCta, Section, SectionHead } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "About",
  "Why Parmana exists: business decisions about autonomous systems that are not enforced when those systems act, and the team building the answer.",
  "/about",
);

const team = [
  {
    name: "Pavan Dev Singh Charak",
    photo: "/team/pavan-charak.png",
    linkedin: "https://www.linkedin.com/in/pavancharak/",
  },
  {
    name: "Mohinder Singh Charak",
    photo: "/team/mohinder-singh-charak.png",
    linkedin: "https://www.linkedin.com/in/mohinder-singh-charak-b246bb346/",
  },
];

const principles = [
  {
    title: "The business decides",
    text: "Parmana does not decide what an agent should do. The business writes the rules, the limits and the approvals.",
  },
  {
    title: "Enforce what can be checked",
    text: "We claim only what the implementation and its tests support, and we label what is not built yet.",
  },
  {
    title: "Evidence over assurance",
    text: "A record that anyone can verify is worth more than a promise that the system behaved.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Autonomous systems should act only as the business decided.">
        <p>
          Parmana exists because business leaders can decide what autonomous systems may do, but nothing reliably
          ensures those decisions hold when the systems act.
        </p>
      </PageHero>

      <Section label="Why Parmana exists">
        <div className="split">
          <div>
            <SectionHead eyebrow="Why" title="The gap between a decision and an action." />
            <p>
              Organizations already have identity, gateways, policy engines and approval workflows. Autonomous systems
              now move through all of them, and each one checks a part. The question of whether this particular action
              followed the business decision, at the moment it ran, is still answered unevenly.
            </p>
            <p>
              Parmana is built to close that gap. It puts the business decision into the execution path and produces a
              record that can be verified independently.
            </p>
          </div>
          <ul className="grid" style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: "none", gap: "1rem" }}>
            {principles.map((p) => (
              <li key={p.title} className="card">
                <h3>{p.title}</h3>
                <p style={{ margin: 0 }}>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="tint" label="Stage">
        <SectionHead eyebrow="Stage" title="A prototype, stated plainly." />
        <p>
          Parmana is at prototype stage. It has not been run at sustained production volume, and there has been no
          independent security audit. The Architecture page labels each part of it by status.
        </p>
        <p>
          The{" "}
          <Link href="/architecture">status and limits are listed on the Architecture page</Link>, with each part
          labelled as built, partly built or planned.
        </p>
      </Section>

      <Section label="Team">
        <SectionHead eyebrow="Team" title="Built by a father and son team." >
          <p>Mohinder Singh Charak and Pavan Dev Singh Charak started Parmana in February 2024.</p>
        </SectionHead>
        <div className="grid grid-2">
          {team.map((m) => (
            <article key={m.name} className="card team-card">
              <Image src={m.photo} alt={`Photograph of ${m.name}`} width={96} height={96} />
              <div>
                <h3>{m.name}</h3>
                <p>
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <span aria-hidden="true">↗</span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
        <CtaRow>
          <PrimaryCta label="Talk to the Team" />
        </CtaRow>
      </Section>
    </>
  );
}
