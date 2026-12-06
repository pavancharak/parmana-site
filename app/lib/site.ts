// Single source of truth for site-wide names, links and navigation.
// Change links here, not in individual pages.

export const siteName = "Parmana Systems";
export const siteUrl = "https://parmanasystems.com";

// Existing public destinations. No other contact details are published here.
export const bookingUrl = "https://cal.com/pavan-charak/";
export const inquiryUrl = "https://parmanasystems.substack.com/survey/8509970";
export const docsUrl = "https://docs.parmanasystems.com";
export const githubUrl = "https://github.com/pavancharak";
export const substackUrl = "https://parmanasystems.substack.com/";
export const substackSurveyUrl = "https://parmanasystems.substack.com/survey/8509970?token=";

export const primaryNav = [
  { href: "/problem", label: "Why approvals aren’t enough" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/platform", label: "Product" },
  { href: "/use-cases", label: "Examples" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
];

export const footerGroups = [
  {
    title: "Explore",
    links: [
      { href: "/problem", label: "Why approvals aren’t enough" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/platform", label: "Product" },
      { href: "/use-cases", label: "Examples" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/research", label: "Research" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/license", label: "License" },
    ],
  },
];

export const externalLinks = [
  { href: docsUrl, label: "Developer guide" },
  { href: githubUrl, label: "Code on GitHub" },
  { href: substackUrl, label: "Substack" },
];
