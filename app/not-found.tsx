import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <span className="eyebrow">Error 404</span>
        <h1>This page is not here.</h1>
        <p className="lede">The link may be out of date. The pages below cover the whole site.</p>
        <div className="button-row">
          <Link className="button button--primary" href="/">
            Go to the home page
          </Link>
          <Link className="button button--ghost" href="/platform">
            Explore the Platform
          </Link>
          <Link className="button button--ghost" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
