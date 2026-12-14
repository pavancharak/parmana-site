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
