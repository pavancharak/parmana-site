// Single source of truth for names, links and navigation.

export const siteName = "Parmana Systems";
export const siteUrl = "https://parmanasystems.com";

// The site has no form backend. Booking requests go to the booking page.
export const bookingUrl = "https://cal.com/pavan-charak/";
export const docsUrl = "https://docs.parmanasystems.com";
export const coreRepoUrl = "https://github.com/pavancharak/parmana-core";
export const githubUrl = "https://github.com/pavancharak";

export const navItems: { href: string; label: string; external?: boolean }[] = [
  { href: "/how-it-works", label: "Platform" },
  { href: "/use-cases", label: "Solutions" },
  { href: "/technology", label: "Architecture" },
  { href: docsUrl, label: "Developers", external: true },
  { href: coreRepoUrl, label: "Resources", external: true },
  { href: "/about", label: "Company" },
];

export const footerGroups = [
  {
    title: "Product",
    links: [
      { href: "/how-it-works", label: "How It Works" },
      { href: "/use-cases", label: "Use Cases" },
      { href: "/technology", label: "Technology" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: bookingUrl, label: "Request a technical briefing", external: true },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: docsUrl, label: "Documentation", external: true },
      { href: coreRepoUrl, label: "parmana-core on GitHub", external: true },
    ],
  },
];
