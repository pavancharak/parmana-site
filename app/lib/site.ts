// Single source of truth for site-wide names, links and navigation.
// Change links here, not in individual pages.

export const siteName = "Parmana Systems";
export const siteUrl = "https://parmanasystems.com";

// Existing public destinations. No other contact details are published here.
export const bookingUrl = "https://cal.com/pavan-charak/";
export const inquiryUrl = "https://parmanasystems.substack.com/survey/8509970";
export const docsUrl = "https://docs.parmanasystems.com";
export const githubUrl = "https://github.com/pavancharak";
export const licenseUrl = "https://docs.parmanasystems.com/license";
export const substackUrl = "https://parmanasystems.substack.com/";

// Site-wide announcement shown above the header. Empty text hides it.
export const siteBanner = {
  text: "AI can propose actions. Businesses delegate authority.",
  linkLabel: "Read the essay",
  href: "/ai-will-change-human-work",
};

export const primaryNav = [
  { href: "/platform", label: "Platform" },
  { href: "/problem", label: "The problem" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/evidence", label: "Evidence" },
];

export const footerGroups = [
  {
    title: "Explore",
    links: [
      { href: "/platform", label: "Platform" },
      { href: "/problem", label: "The problem" },
      { href: "/use-cases", label: "Use cases" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/technology", label: "Technology" },
      { href: "/evidence", label: "Evidence and trust" },
      { href: "/ai-will-change-human-work", label: "Human judgment and AI" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#team", label: "Team" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export const externalLinks = [
  { href: docsUrl, label: "Developer guide" },
  { href: githubUrl, label: "Code on GitHub" },
  { href: substackUrl, label: "Substack" },
  { href: licenseUrl, label: "License" },
];
