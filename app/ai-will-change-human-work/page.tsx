import { CallToAction, Hero, Section } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Human judgment and the limits of AI",
  "AI can propose actions. Businesses delegate authority. Why people must keep control of what AI may do, and how delegated limits are enforced at execution.",
  "/ai-will-change-human-work",
);

export default function AiWillChangeHumanWorkPage() {
  return (
    <>
      <Hero eyebrow="Essay" title="Human judgment should set the limits of what AI may do.">
        <p>AI will change human work. The question for every business is who decides what an AI system may do, and whether it stays within that decision.</p>
      </Hero>

      <Section tone="light" label="Essay">
        <article className="essay">
          <p>
            AI systems now draft, summarize, recommend and act. They issue refunds, pay suppliers, update records and
            call other software. In many businesses the step from recommending an action to carrying it out is shorter
            than the review processes built around it.
          </p>
          <p>
            That makes one distinction worth stating plainly: <strong>being able to act is not the same as being
            allowed to act.</strong>
          </p>

          <h2 className="essay-heading">Authority is delegated, and delegation has limits</h2>
          <p>
            A business decides what it is willing to let others do on its behalf. A finance manager may approve refunds
            up to a set amount. A procurement lead may approve a supplier payment for one account. Those decisions carry
            limits, conditions and a named person responsible for them.
          </p>
          <p>
            AI systems can be given the same kind of responsibility, but the limits do not enforce themselves. An agent
            that can reach the refunds system has access. It does not follow that it has authority to refund any customer,
            for any amount, to any account.
          </p>

          <h2 className="essay-heading">What changes for human work, and what does not</h2>
          <p>
            Some tasks will move to machines, and the work around them will change. People will spend less time on routine
            steps and more time on the decisions that depend on context: which problems are worth solving, which
            information can be trusted, which exceptions are acceptable, and who should own the outcome.
          </p>
          <p>
            Those decisions do not disappear when a system can produce an answer. A recommendation is not a decision. A
            prediction is not accountability. An answer is not authority. Someone still has to decide what the system is
            allowed to do, and be answerable when it does something different.
          </p>

          <h2 className="essay-heading">Approval is not the end of the question</h2>
          <p>
            Many businesses already require a person to approve sensitive actions. That is a good control, but it leaves
            an open question: does the action that runs match the one that was approved?
          </p>
          <p>
            An approval can cover one amount and the request can carry another. The details can change between approval
            and execution. The log can say that a refund was issued without showing which approval covered it. Each of
            these is a gap between what people decided and what happened.
          </p>

          <h2 className="essay-heading">Enforcing the limits is also a human responsibility</h2>
          <p>
            The rules that define delegated authority must be written by people, changed through a review, and be readable
            by someone outside the team that runs the system. Limits that exist only in a prompt, or only in the memory of
            the people who wrote them, cannot be checked.
          </p>
          <p>
            Parmana is built on that view. The business writes the rules and approves them. Each proposed action is checked
            against those rules before it runs, and anything outside them is refused. The decision and its outcome are
            recorded in a signed form that someone outside the business can verify.
          </p>
          <p>
            Parmana does not decide whether a rule is wise or lawful. It makes sure the rules that were set are the rules
            that were applied, and it keeps the evidence that shows it.
          </p>

          <h2 className="essay-heading">Machines can propose. People delegate. Systems enforce.</h2>
          <p>
            We support AI capability and human accountability. Both can coexist. Organizations can use AI widely if they
            keep clear human authority over what it may do, and if they can show afterwards that it stayed within that
            authority.
          </p>
          <p>
            The aim is not to slow automation down. It is to make sure that the speed and reach of AI come with limits that
            people set, and records that people can check.
          </p>
        </article>
      </Section>

      <CallToAction
        heading="Which decisions should stay under human authority?"
        text="Tell us about one task where an AI system would act for your business. We will show where a person should decide, and how the action would be checked before it runs."
      />
    </>
  );
}
