import { HeroPanel } from "../../components/HeroPanel";
import { CallToAction, Hero, Section, SectionHeading } from "../../components/SiteChrome";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata(
  "Fintech solutions: controlling autonomous refund and payment actions",
  "How financial institutions and payment providers control autonomous refund and payment actions with delegated limits, eligibility rules, named approvals and signed records.",
  "/solutions/fintech",
);

const heroVisual = (
  <HeroPanel
    caption="A ₹50,000 refund against a ₹5,000 ceiling"
    items={[
      { label: "Agent proposes a refund", note: "₹50,000 for an eligible payment" },
      { label: "Delegated ceiling", note: "₹5,000, set by the business" },
      { label: "Authorization boundary", note: "The amount is above the ceiling", tone: "highlight" },
      { label: "Blocked", note: "Nothing reaches the payment system", tone: "blocked" },
      { label: "Signed record", note: "The refusal is recorded as evidence", tone: "ok" },
    ]}
  />
);

export default function FintechSolutionPage() {
  return (
    <>
      <Hero
        eyebrow="Solutions: fintech"
        title="Let agents process refunds without giving them unrestricted refund authority." visual={heroVisual}
      >
        <p>
          Payment infrastructure already knows which credentials can call the refund API. It does not, by itself, know the refund ceiling the business approved, or whether this refund was approved for this amount.
        </p>
      </Hero>

      <Section tone="light" label="The business problem">
        <SectionHeading
          eyebrow="The business problem"
          title="A valid credential can still request a refund the business never approved."
          text={
            <p>
              A refund agent can be correctly authenticated, hold the right API permission, and still propose a refund far above the amount the business delegated. The payment API accepts it because the request is technically valid.
            </p>
          }
        />
      </Section>

      <Section tone="soft" label="Why existing controls are not enough">
        <SectionHeading
          eyebrow="Existing controls"
          title="Identity, API permissions and guardrails answer different questions."
          text={
            <ul className="checklist">
              <li>Identity confirms who is acting.</li>
              <li>API permissions confirm what the credential can reach.</li>
              <li>Guardrails and policy engines can flag content, but do not record that a specific amount was within the business&apos;s delegated limit.</li>
            </ul>
          }
        />
      </Section>

      <Section tone="light" label="Where Parmana operates">
        <SectionHeading
          eyebrow="Where Parmana operates"
          title="At the refund boundary, before the payment system receives the request."
          text={
            <>
              <p>
                The business writes its refund authority as explicit, versioned rules: a ceiling, the eligibility of the payment, and a signed approval for any refund that needs one. Each proposed refund is checked against those rules. Only an authorized refund is released, and only once.
              </p>
              <p>
                The payment-refund policy ships in parmana-core and is covered by tests. The Razorpay connector has been tested in test mode only. No live payment has been processed through Parmana.
              </p>
            </>
          }
        />
      </Section>

      <Section tone="soft" label="Execution scenario">
        <SectionHeading
          eyebrow="Scenario"
          title="A ₹50,000 refund against a ₹5,000 delegated limit."
          text={
            <ol className="steps-ordered">
              <li><p>The agent proposes a refund of ₹50,000 for an eligible payment.</p></li>
              <li><p>Parmana retrieves the declared refund ceiling of ₹5,000 and checks the request.</p></li>
              <li><p>The amount exceeds the ceiling, and no signed approval covers ₹50,000. The request is refused.</p></li>
              <li><p>The refusal is not released to the payment system. It is recorded as a signed decision.</p></li>
              <li><p>A manager who wants the refund can approve that exact amount. The approval is single-use.</p></li>
            </ol>
          }
        />
      </Section>

      <Section tone="light" label="What the business gains">
        <SectionHeading
          eyebrow="What you gain"
          title="A refund limit that is enforced, and a record of every decision."
        />
        <ul className="checklist">
          <li>Refunds above the delegated ceiling do not reach the payment system.</li>
          <li>Each refusal and release is recorded and can be verified offline.</li>
          <li>Larger refunds need a named person to approve that exact amount.</li>
        </ul>
        <p className="note">
          The refund scenario is an illustration. It is not a live transaction. See the <a href="/how-it-works">refund walkthrough</a> for the same sequence in more detail.
        </p>
      </Section>

      <CallToAction
        heading="Start with one refund workflow in a test setup."
        text="We will map the ceiling, the eligibility rule and the approval your business needs, and show the record each decision would produce."
      />
    </>
  );
}
