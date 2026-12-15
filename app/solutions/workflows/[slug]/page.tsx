import { HeroPanel, short } from "../../../components/HeroPanel";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallToAction, Hero, Section, SectionHeading, StatusTag } from "../../../components/SiteChrome";
import { pageMetadata } from "../../../lib/metadata";
import { getUseCase, useCases } from "../../../lib/useCases";

type Params = { slug: string };

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) return {};
  return pageMetadata(useCase.name, useCase.summary, `/solutions/workflows/${useCase.slug}`);
}

export default async function UseCasePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();

  const rows = [
    { label: "What the business delegates", text: useCase.delegates },
    { label: "What authority is defined", text: useCase.authority },
    { label: "What Parmana evaluates", text: useCase.evaluates },
    { label: "When a request exceeds that authority", text: useCase.whenExceeded },
    { label: "What evidence is produced", text: useCase.evidence },
  ];


  const heroVisual = (
    <HeroPanel
      caption="This workflow, in five questions"
      items={[
        { label: "What is delegated", note: short(useCase.delegates) },
        { label: "Authority defined", note: short(useCase.authority) },
        { label: "What is checked", note: short(useCase.evaluates), tone: "highlight" },
        { label: "When exceeded", note: short(useCase.whenExceeded), tone: "blocked" },
        { label: "Evidence", note: short(useCase.evidence), tone: "ok" },
      ]}
    />
  );
  return (
    <>
      <Hero
        eyebrow="Use case"
        title={useCase.name} visual={heroVisual}
        actions={<a className="button button-primary" href="/contact">Discuss a pilot</a>}
      >
        <p>{useCase.summary}</p>
        <p>
          <StatusTag status={useCase.status} /> <span className="status-note">{useCase.statusNote}</span>
        </p>
      </Hero>

      <Section tone="light" label="How this use case works">
        <SectionHeading
          eyebrow="The five questions"
          title="What is delegated, what is checked, and what is recorded."
          text={
            <p>
              The descriptions below state what a policy for this workflow would do. Where the status is planned or in development, this is a design, not a running system.
            </p>
          }
        />
        <dl className="spec">
          {rows.map((r) => (
            <div key={r.label} className="spec-row">
              <dt>{r.label}</dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="soft" label="Other use cases">
        <SectionHeading eyebrow="Other use cases" title="The same method applies to each workflow." />
        <ul className="link-list">
          {useCases
            .filter((u) => u.slug !== useCase.slug)
            .map((u) => (
              <li key={u.slug}>
                <a href={`/solutions/workflows/${u.slug}`}>{u.name} <span aria-hidden="true">→</span></a>
              </li>
            ))}
        </ul>
      </Section>

      <CallToAction
        heading={`Bring one ${useCase.name.toLowerCase()} workflow.`}
        text="Describe the authority your business would delegate, and we will show where the check sits and what the record would contain."
      />
    </>
  );
}
