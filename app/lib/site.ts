// Single source of truth for names, links and navigation.
// Change links here, not in individual pages.

export const siteName = "Parmana Systems";
export const siteUrl = "https://parmanasystems.com";

// Working destinations. The site has no form backend, so enquiries go to these.
export const bookingUrl = "https://cal.com/pavan-charak/";
export const inquiryUrl = "https://parmanasystems.substack.com/survey/8509970";
export const docsUrl = "https://docs.parmanasystems.com";
export const coreRepoUrl = "https://github.com/pavancharak/parmana-core";
export const connectorsRepoUrl = "https://github.com/pavancharak/parmana-connectors";
export const githubUrl = "https://github.com/pavancharak";

export const primaryCta = { label: "Discuss Your Use Case", href: bookingUrl, external: true };
export const secondaryCta = { label: "Explore the Platform", href: "/platform", external: false };

export const navItems = [
  { href: "/problem", label: "The Problem" },
  { href: "/platform", label: "Platform" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/architecture", label: "Architecture" },
  { href: "/use-cases", label: "Use Cases" },
  { href: "/developers", label: "Developers" },
  { href: "/about", label: "About" },
];

export const footerGroups = [
  {
    title: "Product",
    links: [
      { href: "/platform", label: "Platform" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/architecture", label: "Architecture" },
      { href: "/use-cases", label: "Use Cases" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/problem", label: "The Problem" },
      { href: "/developers", label: "Developers" },
      { href: docsUrl, label: "Documentation", external: true },
      { href: coreRepoUrl, label: "parmana-core on GitHub", external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: bookingUrl, label: "Book a call", external: true },
    ],
  },
];
