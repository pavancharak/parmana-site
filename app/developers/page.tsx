import { HeroPanel } from "../components/HeroPanel";
import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { connectorsRepoUrl, coreRepoUrl, docsUrl, verifierRepoUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Developers: understand, integrate, test and verify",
  "Technical documentation for engineers: the architecture, the HTTP API and SDKs, how to test a release, and how to verify a record independently.",
  "/developers",
);

const repos = [
  {
    name: "parmana-core",
    url: coreRepoUrl,
    text: "The policy engine, the authorization and signing code, the HTTP API server and the TypeScript and Python SDKs.",
  },
  {
    name: "parmana-connect",
    url: "https://github.com/pavancharak/parmana-connect",
    text: "A connector service. It receives approved actions from Parmana and carries them out against an HTTP system, described by a manifest.",
  },
  {
    name: "parmana-connectors",
    url: connectorsRepoUrl,
    text: "Connectors for business systems. Each connector is tested against its own system.",
  },
  {
    name: "parmana-verifier",
    url: verifierRepoUrl,
    text: "The offline verifier, in TypeScript and Python. It checks a signed record against a public key, with no Parmana service involved.",
  },
];

const stages = [
  {
    id: "understand",
    label: "1. Understand",
    title: "Know where Parmana sits in the request path.",
    text: "An agent's proposed action goes to Parmana before any business system. Parmana decides under a versioned policy and signs the decision. Only a released action goes on to a connector.",
    list: [
      "Declared: the business writes its authority as versioned policy.",
      "Authorized: each proposed action is checked against that policy. No matching rule means refused.",
      "Executed: only a released action reaches its connector, once.",
      "Proven: the decision and the outcome are recorded as a signed record that anyone can verify.",
    ],
  },
  {
    id: "integrate",
    label: "2. Integrate",
    title: "Install an SDK or call the HTTP API.",
    text: "Use the TypeScript SDK, the Python SDK or the HTTP API. The API has an OpenAPI specification, so the exact request fields come from the spec, not from this page.",
    list: [
      "Public keys for checking signatures are served at /.well-known/jwks.json.",
      "Transactions are submitted and executed through /transactions and /transactions/{businessTransactionId}/execute.",
      "Decisions are checked through /verify and /verification/{businessTransactionId}, and receipts through /receipt.",
      "The kill switch status is at /kill-switch/status. Operators can stop new execution there.",
    ],
  },
  {
    id: "test",
    label: "3. Test",
    title: "Run the suite and the end-to-end example before you connect a live system.",
    text: "The core repository runs its build, tests and evaluation scenarios from the command line. The tutorial runs the whole chain, from the policy decision to the signed record. It needs the setup in the repository's running guide.",
    list: [
      "npm test runs the build of the packages and the test suite.",
      "npm run evaluate runs the evaluation scenarios and reports the results.",
      "The end-to-end tutorial is in examples/tutorials/60-end-to-end-enterprise-execution.",
    ],
  },
  {
    id: "verify",
    label: "4. Verify",
    title: "Check a record without trusting Parmana.",
    text: "A record is checked against a public key you choose to trust. The verifier needs only the record, the trust file and the key. It does not contact Parmana.",
    list: [
      "parmana-verify checks a record against a trust file and a public key.",
      "A tampered record fails verification.",
      "Confirming that a key belongs to your business is a separate step, outside the verifier.",
    ],
  },
];

const codeBlocks = [
  {
    label: "Install the SDKs and the verifier",
    code: `# TypeScript: connector SDK
npm install @parmana/connector-sdk

# Python: core SDK, and the connector SDK for connector authors
pip install parmana
pip install parmana-connector-sdk

# Offline verifier
npm install -g @parmana/verifier
pip install parmana-verifier`,
  },
  {
    label: "Test the core repository",
    code: `git clone https://github.com/pavancharak/parmana-core.git
cd parmana-core
npm ci
npm test
npm run evaluate

# End-to-end tutorial (needs the setup in the running guide)
npx tsx examples/tutorials/60-end-to-end-enterprise-execution/run.ts`,
  },
  {
    label: "Verify a record offline",
    code: `# Check a signed record against a trust file and the public key you trust
parmana-verify <proof.json> <trust.json> --trust-anchor <public-key.pem>

# Confirm the fingerprint of a key you received
parmana-verify key-fingerprint <public-key.pem>`,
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

const heroVisual = (
  <HeroPanel
    caption="The request path, end to end"
    items={[
      { label: "Agent", note: "Proposes an action" },
      { label: "Parmana API", note: "Decides under a versioned policy", tone: "highlight" },
      { label: "Connector", note: "Carries out only released actions", tone: "ok" },
      { label: "Signed record", note: "Decision and outcome, in one record" },
      { label: "Verifier", note: "parmana-verify, offline, with your key" },
    ]}
  />
);

export default function DevelopersPage() {
  return (
    <>
      <Hero eyebrow="Developers" title="Understand, integrate, test and verify." visual={heroVisual}>
        <p>
          Send each proposed action to Parmana before it runs. Parmana returns a decision, and a released action goes on to a connector. Each stage below points to what you can run or read today.
        </p>
      </Hero>

      {stages.map((s, i) => (
        <Section key={s.id} id={s.id} tone={i % 2 === 0 ? "light" : "soft"} label={s.label}>
          <SectionHeading eyebrow={s.label} title={s.title} text={<p>{s.text}</p>} />
          <ul className="checklist">
            {s.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ))}

      <Section tone="dark" label="Commands">
        <SectionHeading
          eyebrow="Commands"
          title="Copy the commands that exist today."
          text={<p>These commands are taken from the repositories. Check the readme of each repository for its current setup.</p>}
        />
        {codeBlocks.map((b) => (
          <div key={b.label} className="code-group">
            <p className="eyebrow">{b.label}</p>
            <pre className="code-block" aria-label={b.label}>
              <code>{b.code}</code>
            </pre>
          </div>
        ))}
      </Section>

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

      <Section tone="soft" label="Source repositories">
        <SectionHeading
          eyebrow="Source"
          title="Read the code, run the tests, check the claims."
          text={<p>All four repositories are public. Claims are listed with the code and tests that support them.</p>}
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

      <Section tone="light" label="Open source">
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
        secondary={{ href: "/security", label: "Read how the evidence is verified" }}
      />
    </>
  );
}
