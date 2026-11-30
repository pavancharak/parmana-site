import type { Metadata } from "next";
import { CallToAction, PageIntro, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Team";
const description = "A team helping businesses stay in control as AI agents act.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/team" },
  openGraph: { title, description, url: "/team", siteName: "Parmana", type: "website" },
  twitter: { card: "summary", title, description },
};

const team = [
  {
    name: "Pavan Dev Singh Charak",
    role: "Founder and Product Lead",
    text: "Leads the product and its design. Built the first version of the system that checks what AI agents are allowed to do.",
    github: "https://github.com/pavancharak",
  },
  {
    name: "Mohinder Singh Charak",
    role: "Co-Founder and Director",
    text: "Co-founder and director of Parmana.",
  },
  {
    name: "K. Venkata Abhigna",
    role: "Partnerships",
    text: "Works with organizations that use AI automation in regulated industries.",
  },
];

export default function TeamPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="Team" title="A team helping businesses stay in control as AI agents act.">
        <p>We are building practical ways for organizations to give work to AI agents while keeping clear limits on what they can do.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <div className="grid-3" style={{ marginTop: 0 }}>
            {team.map((person) => (
              <div className="card" key={person.name}>
                <h2 style={{ fontSize: "1.3rem" }}>{person.name}</h2>
                <p className="eyebrow" style={{ marginTop: 10, marginBottom: 0 }}>{person.role}</p>
                <p className="body" style={{ marginTop: 14 }}>{person.text}</p>
                {person.github ? (
                  <p style={{ marginTop: 14 }}>
                    <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        heading="Build with us."
        text="For partnerships, design reviews or research, book a call."
      />
      <SiteFooter />
    </main>
  );
}
