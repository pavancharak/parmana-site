import { HeroPanel } from "../../components/HeroPanel";
import { CallToAction, Hero, Section, SectionHeading } from "../../components/SiteChrome";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata(
  "Enterprise solutions: enforcing business authority over agents",
  "How organizations enforce delegated business authority over AI agents that act across ERP, CRM and internal APIs, with each action checked before it runs and recorded.",
  "/solutions/enterprise",
);

const heroVisual = (
  <HeroPanel
    caption="A CRM change outside the delegated scope"
    items={[
      { label: "Agent proposes an update", note: "A field on a deal record" },
      { label: "Delegated scope", note: "The fields the business allows" },
      { label: "Authorization boundary", note: "The field is outside that scope", tone: "highlight" },
      { label: "Refused before the CRM", note: "The change never reaches the system", tone: "blocked" },
      { label: "Signed record", note: "The decision and its rule are recorded", tone: "ok" },
    ]}
  />
);

export default function EnterpriseSolutionPage() {
  return (
    <>
      <Hero
        eyebrow="Solutions: enterprise"
        title="One set of authority rules for agents that act across your business systems." visual={heroVisual}
      >
        <p>
          An agent that updates a CRM record, changes an ERP entry or calls an internal API can be authorized by the system it reaches. That is not the same as the business having authorized the specific change.
        </p>
      </Hero>

      <Section tone="light" label="The business problem">
        <SectionHeading
          eyebrow="The business problem"
          title="Each system checks access. None of them checks the business rule for the action."
          text={
            <p>
              Agents often reach several systems with broad access. Each system accepts the request because the credential is valid. No single system holds the business rule that says which changes were delegated, to whom, and within what limits.
            </p>
          }
        />
      </Section>

      <Section tone="soft" label="Why existing controls are not enough">
        <SectionHeading
          eyebrow="Existing controls"
          title="Access management stays in place. It does not carry the business rule."
          text={
            <ul className="checklist">
              <li>Identity and access tools decide who can reach each system.</li>
              <li>API gateways limit traffic and check the credential.</li>
              <li>Application logs record what a system did, usually written by that system.</li>
            </ul>
          }
        />
      </Section>

      <Section tone="light" label="Where Parmana operates">
        <SectionHeading
          eyebrow="Where Parmana operates"
          title="Between the agent and the systems it acts in."
          text={
            <>
              <p>
                Parmana checks each proposed action against the rules the business declared for that agent and that system. Released actions go on to a connector, which carries them out. Parmana does not replace the systems, and it does not check actions that bypass its gateway.
              </p>
              <p>
                Connectors exist for GitHub, Slack and HubSpot in the connectors repository. GitHub has passed live tests against a test repository. Slack and HubSpot have not yet run against a live system.
              </p>
            </>
          }
        />
      </Section>

      <Section tone="soft" label="Execution scenario">
        <SectionHeading
          eyebrow="Scenario"
          title="An agent proposes a change to a CRM record it was not delegated."
          text={
            <ol className="steps-ordered">
              <li><p>The agent proposes an update to a deal record in the CRM.</p></li>
              <li><p>Parmana checks the record and the field against the rules declared for that agent.</p></li>
              <li><p>The field is not in the delegated scope. The action is refused before it reaches the CRM.</p></li>
              <li><p>The refusal is recorded, with the rule it was checked against.</p></li>
            </ol>
          }
        />
      </Section>

      <Section tone="light" label="What the business gains">
        <SectionHeading eyebrow="What you gain" title="Authority defined once, enforced everywhere the agent acts." />
        <ul className="checklist">
          <li>A single declared rule for each agent, instead of separate, unrelated permissions in each system.</li>
          <li>Refused actions never reach the system they target.</li>
          <li>A record for each action, which an auditor can check without trusting the system that acted.</li>
        </ul>
        <p className="note">
          Status of each workflow is on the <a href="/solutions">solutions page</a>. Planned workflows are designs, not running systems.
        </p>
      </Section>

      <CallToAction
        heading="Pick one agent and one system to start."
        text="We will define its delegated scope, run the check in a test setup, and show the record each action leaves."
      />
    </>
  );
}
