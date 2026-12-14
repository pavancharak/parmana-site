// Single source of truth for site-wide names, links and navigation.
// Change links here, not in individual pages.

export const siteName = "Parmana Systems";
export const siteUrl = "https://parmanasystems.com";

// Existing public destinations. No other contact details are published here.
export const bookingUrl = "https://cal.com/pavan-charak/";
export const inquiryUrl = "https://parmanasystems.substack.com/survey/8509970";
export const docsUrl = "https://docs.parmanasystems.com";
export const githubUrl = "https://github.com/pavancharak";
export const coreRepoUrl = "https://github.com/pavancharak/parmana-core";
export const connectorsRepoUrl = "https://github.com/pavancharak/parmana-connectors";
export const verifierRepoUrl = "https://github.com/pavancharak/parmana-verifier";
export const licenseUrl = "https://docs.parmanasystems.com/license";
export const substackUrl = "https://parmanasystems.substack.com/";

// Site-wide announcement shown above the header. Empty text hides it.
export const siteBanner = {
  text: "Access is not authority.",
  linkLabel: "See the refund example",
  href: "/how-it-works",
};

export const primaryNav = [
  { href: "/platform", label: "Platform" },
  { href: "/problem", label: "The problem" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/evidence", label: "Evidence" },
  { href: "/developers", label: "Developers" },
];

export const footerGroups = [
  {
    title: "Explore",
    links: [
      { href: "/platform", label: "Platform" },
      { href: "/problem", label: "The problem" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/use-cases", label: "Use cases" },
      { href: "/evidence", label: "Evidence and trust" },
      { href: "/developers", label: "Developers" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/ai-will-change-human-work", label: "Human judgment and AI" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export const externalLinks = [
  { href: docsUrl, label: "Developer documentation" },
  { href: coreRepoUrl, label: "parmana-core on GitHub" },
  { href: connectorsRepoUrl, label: "parmana-connectors on GitHub" },
  { href: substackUrl, label: "Substack" },
  { href: licenseUrl, label: "License" },
];

// Pre-written demo request. Opens the visitor's own email app; nothing is sent by the site.
// Recipient is left blank: the site does not publish a contact address.
const demoRequestSubject = "Demo request: delegated authority for AI agent actions";
const demoRequestBody = [
  "Hello,",
  "",
  "I would like a demonstration of Parmana. I want to see how an AI agent's proposed actions are checked against the authority we delegate before they run, and what signed record each decision leaves.",
  "",
  "The workflow I have in mind is: [describe one workflow in a line, e.g. refunds up to a set amount]",
  "",
  "Could we book a 30-minute call? Times that suit me: [option 1], [option 2].",
  "",
  "Thank you,",
  "[Your name]",
  "[Company and role]",
].join("\n");
export const demoRequestMailto = `mailto:?subject=${encodeURIComponent(demoRequestSubject)}&body=${encodeURIComponent(demoRequestBody)}`;
