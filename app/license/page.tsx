import type { Metadata } from "next";
import { SiteFooter, SiteHeader, PageIntro } from "../components/SiteChrome";

const title = "License";
const description = "Parmana's code, including the main system, the developer tools and the offline checker, is free to use under the Apache 2.0 license.";
const licenseUrl = "https://docs.parmanasystems.com/license";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/license" },
  openGraph: { title, description, url: "/license", siteName: "Parmana Systems", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function LicensePage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="License" title="Free and open source, under Apache 2.0.">
        <p>You can read, use and build on Parmana under a license your legal team will already know.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <div className="license-highlight" role="note">
            <p className="license-statement">
              Parmana&apos;s code, including the main system, the developer tools and the offline checker, is free to use under the Apache 2.0 license.
            </p>
            <div className="cta-row">
              <a className="button" href={licenseUrl} target="_blank" rel="noopener noreferrer">Read the license</a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
