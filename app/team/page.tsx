import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Team";
const description = "The people building Parmana, and why the company exists.";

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
    text: "Leads the product and its design. Built the first version of the system that checks what AI agents may do.",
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
    text: "Works with organizations that use AI to automate work in regulated industries.",
  },
];

export default function TeamPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="Team" title="The people building Parmana.">
        <p>Parmana is a team building practical ways for businesses to hand work to AI while keeping clear limits on what it can do.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap narrow">
          <SectionHeading eyebrow="Our story" title="Why Parmana exists." />
          <div className="business-prose">
            <p>AI tools are getting better at taking actions, not only answering questions. They can issue refunds, pay suppliers and change systems. Most businesses still control these tools with access settings, written instructions and reports written after the fact.</p>
            <p>Pavan Dev Singh Charak started Parmana in February 2024. It started with a vision. Businesses need to be able to define their rules for AI agents precisely, in a way that always produces the same result. Until they can, it is not safe to work alongside automated systems. Automated systems act the way they were instructed, and no more.</p>
            <p>The missing layer is authority. Someone has to establish, clearly and in advance, what each automated system is allowed to do. That is the layer Parmana is building. We are clear about what is finished and what is not. Parmana is an early stage project.</p>
          </div>
        </div>
      </section>

      <section className="block block-soft">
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
