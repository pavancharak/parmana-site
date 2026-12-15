import { HeroPanel } from "../components/HeroPanel";
import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The problem: access is not authority",
  "Valid credentials do not establish unlimited business authority. Why existing permission systems are not enough for delegated, autonomous work, and why authority must be checked at the level of each action.",
  "/problem",
);

const whyNotUnlimited = [
  "A credential proves who is calling. It does not say what the business permitted that caller to do.",
  "An API can accept a request because the credential allows refunds in general. The business may have allowed refunds only up to a limit, for eligible payments, approved by a named person above that limit.",
  "Those conditions are business decisions. They usually live in a policy document, a person's judgment or a prompt. None of them is enforced by the credential.",
];

const whyPermissionsFallShort = [
  "Permission systems decide who can reach a resource, and for which operations.",
  "They are built around people and services with stable roles. A delegated workflow is different: the same agent may act for many requests, with limits that change by amount, counterparty and purpose.",
  "Granting broader permissions to fit the workflow widens what the agent can do in every case, not only the case the business meant.",
];

const whyAutonomyMatters = [
  "When a person drafts a refund, another person usually reviews it before it is sent. When an agent acts, the step from proposing an action to executing it can be a single request.",
  "Review processes built around people do not run at the speed of software. The check has to happen at the moment of execution.",
  "Autonomous execution means more actions run without a person looking at each one. Each of them still needs to fall within the authority the business gave.",
];

const actionLevel = [
  "A policy for the whole agent is too coarse. An agent allowed to issue refunds can issue a refund of any size, to any account, unless each action is checked.",
  "The check has to see the specific action: its amount, its target, its purpose, and whether an approval covers exactly this action.",
  "Parmana evaluates authority per action, and refuses any action that no rule permits.",
];

const heroVisual = (
  <HeroPanel
    caption="Four questions, in order"
    items={[
      { label: "Valid credentials", note: "Who or what is acting?" },
      { label: "API permissions", note: "What can this credential reach?" },
      { label: "Delegated business authority", note: "What did the business actually permit?", tone: "highlight" },
      { label: "Authorized execution", note: "Checked against that authority before it ran", tone: "ok" },
    ]}
  />
);

export default function ProblemPage() {
  return (
    <>
      <Hero
        eyebrow="The problem"
        title="Access is not authority." visual={heroVisual}
        id="top"
      >
        <p>
          An AI agent can have valid credentials and a working connection to a payment system. That does not mean every payment the system allows is one the business delegated.
        </p>
      </Hero>

      <Section tone="light" label="Why credentials do not establish unlimited authority">
        <SectionHeading
          eyebrow="Credentials"
          title="Valid credentials are not unlimited business authority."
          text={<p>Identity, access and authority answer three different questions. Most systems only answer the first two.</p>}
        />
        <ul className="checklist">
          {whyNotUnlimited.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="Why permission systems are not enough for delegated work">
        <SectionHeading
          eyebrow="Permissions"
          title="Permission systems were built for roles, not for delegated decisions."
          text={<p>Existing permission systems remain necessary. They are not designed to express what a business delegated for each action.</p>}
        />
        <ul className="checklist">
          {whyPermissionsFallShort.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section tone="light" label="Why autonomous execution makes this more important">
        <SectionHeading
          eyebrow="Autonomy"
          title="The gap grows as more work runs without a person in the loop."
          text={<p>The question was always whether an action was authorized. Autonomy makes it urgent, because the action may run before anyone asks.</p>}
        />
        <ul className="checklist">
          {whyAutonomyMatters.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="Why authority must be evaluated per action">
        <SectionHeading
          eyebrow="Per action"
          title="Business authority has to be checked for each action, not for the agent in general."
          text={<p>The rule the business cares about is about one action at a time.</p>}
        />
        <ul className="checklist">
          {actionLevel.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section tone="light" label="Where it fits" id="where-it-fits">
        <SectionHeading
          eyebrow="Where Parmana fits"
          title="Parmana sits beside existing infrastructure, not in place of it."
          text={
            <>
              <p>
                Identity systems establish who is acting. Access controls decide what a credential can reach. API gateways and policy engines enforce system permissions and rules. These remain important, and Parmana depends on them.
              </p>
              <p>
                Parmana adds the layer they do not represent: whether a specific action was within the authority the business delegated. It records the decision as signed evidence.
              </p>
            </>
          }
        />
        <div className="table-wrap">
          <table className="compare">
            <caption className="visually-hidden">What existing infrastructure does and what Parmana adds</caption>
            <thead>
              <tr>
                <th scope="col">Existing infrastructure</th>
                <th scope="col">Parmana</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Establishes identity</td><td>Represents delegated business authority</td></tr>
              <tr><td>Grants access</td><td>Evaluates authorization for an action</td></tr>
              <tr><td>Enforces system permissions</td><td>Enforces delegated authority</td></tr>
              <tr><td>Records system activity</td><td>Produces verifiable execution evidence</td></tr>
            </tbody>
          </table>
        </div>
        <p className="note">
          Parmana does not replace identity and access management, API gateways or policy engines. It checks only actions that pass through its gateway. It does not yet check an agent that calls a business system directly.
        </p>
      </Section>

      <CallToAction
        heading="Find the one action where access is not enough."
        text="Bring one workflow where an agent would act for your business. We will look at where the delegated authority sits, and where a check would go."
      />
    </>
  );
}
