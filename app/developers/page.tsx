import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { connectorsRepoUrl, coreRepoUrl, docsUrl, verifierRepoUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Developers: architecture, API, SDKs and source",
  "Technical documentation for engineers: architecture, the HTTP API, TypeScript and Python SDKs, integration guides, source repositories, example workflows and how to contribute.",
  "/developers",
);

const repos = [
  {
    name: "parmana-core",
    url: coreRepoUrl,
    text: "The policy engine, the authorization and signing code, the HTTP API server and the SDKs. Apache 2.0.",
  },
  {
    name: "parmana-connectors",
    url: connectorsRepoUrl,
    text: "The services that carry out released actions in business systems. Each connector is tested against its own system.",
  },
  {
    name: "parmana-verifier",
    url: verifierRepoUrl,
    text: "The offline verifier. It checks a signed record against a public key, with no Parmana service involved.",
  },
];

const docs = [
  { label: "Architecture overview", href: `${docsUrl}/architecture/overview` },
  { label: "API reference", href: `${docsUrl}/api-reference/introduction` },
  { label: "Authentication", href: `${docsUrl}/api-reference/authentication` },
  { label: "Error catalog", href: `${docsUrl}/api-reference/error-catalog` },
  { label: "TypeScript SDK", href: `${docsUrl}/sdks/typescript` },
  { label: "Python SDK", href: `${docsUrl}/sdks/python` },
  { label: "TypeScript quickstart", href: `${docsUrl}/guides/typescript-sdk-quickstart` },
  { label: "Python quickstart", href: `${docsUrl}/guides/python-sdk-quickstart` },
];

export default function DevelopersPage() {
  return (
    <>
      <Hero
        eyebrow="Developers"
        title="Integrate Parmana into the path your agents already use."
      >
        <p>
          Send each proposed action to Parmana before it runs. Parmana returns a decision, and a released action goes on to a connector. Start with the architecture, then the API or an SDK.
        </p>
      </Hero>

      <Section tone="light" label="Documentation">
        <SectionHeading
          eyebrow="Documentation"
          title="Architecture, API and SDK documentation"
          text={<p>The hosted documentation covers the API, the SDKs and the integration guides.</p>}
        />
        <ul className="link-grid">
          {docs.map((d) => (
            <li key={d.href}>
              <a href={d.href} target="_blank" rel="noopener noreferrer">
                {d.label} <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="Integration model">
        <SectionHeading
          eyebrow="Integration model"
          title="Three steps to put Parmana in front of an action."
          text={<p>The exact fields depend on the policy. The API reference lists what each request must carry.</p>}
        />
        <ol className="steps-ordered">
          <li><p>Declare the authority as a versioned policy, and have a second person approve the change.</p></li>
          <li><p>Send the agent&apos;s proposed action, with the facts the policy needs, to the Parmana API or SDK.</p></li>
          <li><p>Act on the decision: a released action goes to its connector; a refused action is not executed and its refusal is recorded.</p></li>
        </ol>
      </Section>

      <Section tone="light" label="Source repositories">
        <SectionHeading
          eyebrow="Source"
          title="Read the code, run the tests, check the claims."
          text={<p>All three repositories are public. Claims are listed with the code and tests that support them.</p>}
        />
        <div className="grid-cards">
          {repos.map((r) => (
            <article key={r.name} className="card">
              <h3 className="h3">{r.name}</h3>
              <p className="body-text">{r.text}</p>
              <a className="card-link-target" href={r.url} target="_blank" rel="noopener noreferrer">
                View on GitHub <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="soft" label="Example workflow">
        <SectionHeading
          eyebrow="Example workflow"
          title="Run the end-to-end example from the repository."
          text={<p>The tutorial runs the whole chain, from the policy decision to the signed record. It needs the setup described in the repository&apos;s running guide.</p>}
        />
        <pre className="code-block" aria-label="Example command">
          <code>{`npx tsx examples/tutorials/60-end-to-end-enterprise-execution/run.ts`}</code>
        </pre>
      </Section>

      <Section tone="light" label="Contributing and security">
        <SectionHeading
          eyebrow="Open source"
          title="Contributions, questions and security reports."
          text={
            <ul className="checklist">
              <li>Read CONTRIBUTING.md in parmana-core before opening a change.</li>
              <li>Questions and feature requests go to GitHub Discussions and Issues in the repository.</li>
              <li>Security issues are reported privately, as SECURITY.md describes. Do not open a public issue for them.</li>
              <li>The security challenge describes what counts as breaking Parmana on a copy you run yourself.</li>
            </ul>
          }
        />
      </Section>

      <CallToAction
        heading="Build one integration first."
        text="Start with one action in a test setup, check its decisions and records, and then decide what to connect to a live system."
        primary={{ href: "/contact", label: "Discuss a pilot" }}
        secondary={{ href: docsUrl, label: "Explore the developer documentation" }}
      />
    </>
  );
}
