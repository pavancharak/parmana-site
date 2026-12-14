import Link from "next/link";
import { CallToAction, Hero, Section, SectionHeading, StatusTag, statusLabels, type Status } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { useCases } from "../lib/useCases";

export const metadata = pageMetadata(
  "Use cases: payments, refunds, vendor payments and business workflows",
  "Four business workflows where an AI agent acts for a business: what the business delegates, what authority is defined, what Parmana evaluates and what it records. Each is labelled by status.",
  "/use-cases",
);

const legend: { status: Status; text: string }[] = [
  { status: "implemented", text: "In the code and covered by tests." },
  { status: "demonstrable", text: "Can be run from the open-source repository, with the limits stated." },
  { status: "development", text: "Parts exist. Not yet run end to end against a live business system." },
  { status: "planned", text: "Designed, not built." },
];

export default function UseCasesPage() {
  return (
    <>
      <Hero
        eyebrow="Use cases"
        title="Delegate work that matters."
      >
        <p>
          Each use case follows the same five questions, so you can compare them. Each is labelled by what exists today, not by what is intended.
        </p>
      </Hero>

      <Section tone="light" label="Status key">
        <SectionHeading eyebrow="How to read the status" title="One label, one meaning." />
        <dl className="legend">
          {legend.map((l) => (
            <div key={l.status} className="legend-item">
              <dt><StatusTag status={l.status} /> <span className="visually-hidden">{statusLabels[l.status]}</span></dt>
              <dd>{l.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="soft" label="Business workflows">
        <div className="grid-cards">
          {useCases.map((u) => (
            <article key={u.slug} className="card card-link">
              <StatusTag status={u.status} />
              <h2 className="h3">{u.name}</h2>
              <p className="body-text">{u.summary}</p>
              <Link className="card-link-target" href={`/use-cases/${u.slug}`}>
                Read the use case <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <CallToAction
        heading="Choose the workflow where authority matters most."
        text="Start with one critical workflow. We can map its delegated authority, the check it needs, and the record it would produce."
      />
    </>
  );
}
