import Link from "next/link";
import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The problem: valid access can still produce unauthorized actions",
  "Why authentication success does not mean authorization success, and how valid credentials can still lead to actions outside the authority a business delegated.",
  "/problem",
);

const scenarios = [
  {
    title: "Stolen but valid credentials",
    text: "An attacker uses real credentials. The login succeeds, because the credentials are genuine. Nothing checks whether the requested action was ever authorized.",
  },
  {
    title: "An administrator beyond their responsibility",
    text: "A user can reach resources outside their legitimate job. Their role allows the access, so the system permits it.",
  },
  {
    title: "An API key used out of scope",
    text: "A key issued for one purpose is used for operations it was never intended to cover.",
  },
  {
    title: "An AI agent refunding above its limit",
    text: "An agent with valid API credentials issues a ₹50,000 refund. The business had delegated up to ₹5,000 for one merchant.",
  },
  {
    title: "A service account acting without authority",
    text: "An authenticated service account performs an operation nobody authorized. The identity is valid and the request is well formed.",
  },
];

export default function ProblemPage() {
  return (
    <>
      <Hero
        eyebrow="The problem"
        title="Valid access can still produce unauthorized actions."
      >
        <p>
          Your systems authenticate users, and your APIs validate credentials. Neither confirms that a specific action is within the authority your business actually delegated.
        </p>
      </Hero>

      <Section tone="light" label="Authentication and authorization">
        <SectionHeading
          eyebrow="The distinction"
          title="Authentication success does not mean authorization success."
          text={
            <>
              <p>
                <strong>Authentication establishes identity:</strong> who is making the request.
              </p>
              <p>
                <strong>Authorization establishes permission:</strong> what that identity may do, in this case, for this amount, with this merchant.
              </p>
              <p>
                Parmana ensures that delegated authority is enforced before an action reaches execution.
              </p>
            </>
          }
        />
      </Section>

      <Section tone="soft" label="Five scenarios">
        <SectionHeading
          eyebrow="Where it goes wrong"
          title="Which of these could happen in your business this week?"
        />
        <ol className="rule-list" aria-label="Five scenarios where valid access leads to unauthorized actions">
          {scenarios.map((s, i) => (
            <li key={s.title}>
              <p className="rule-item-title">
                <span className="visually-hidden">{i + 1}. </span>
                {s.title}
              </p>
              <p className="rule-item-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="See it in action">
        <SectionHeading
          eyebrow="Demonstration"
          title="The same credentials can produce two different outcomes."
          text="The home page has an illustration of this case: an AI agent with valid credentials asks for a refund, and the delegated authority decides what happens."
        />
        <p className="closing-copy">
          <Link href="/#demonstration">Open the authorization demonstration</Link>
        </p>
      </Section>

      <CallToAction
        heading="Which AI action would your current controls allow, without checking the authority behind it?"
        text="Bring one task where software or an AI agent acts for your business. We’ll show how its delegated authority would be enforced before it runs."
      />
    </>
  );
}
