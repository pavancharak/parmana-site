import type { Metadata } from "next";
import { SiteFooter, SiteHeader, PageIntro } from "../components/SiteChrome";

const title = "License";
const description = "Parmana code is made available under the Apache License, Version 2.0. The license text defines the permissions, conditions and limitations that apply.";
const licenseUrl = "https://docs.parmanasystems.com/license";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/license" },
  openGraph: { title, description, url: "/license", siteName: "Parmana", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function LicensePage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="License" title="Open source under the Apache 2.0 license.">
        <p>Review the license terms before using, modifying or distributing Parmana.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <div className="license-highlight" role="note">
            <p className="license-statement">
              Parmana code is made available under the Apache License, Version 2.0. The license text defines the permissions, conditions and limitations that apply.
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
