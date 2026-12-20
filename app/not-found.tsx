import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>This page doesn’t exist.</h1>
        <p className="lede">The link may be out of date. Start again from the home page.</p>
        <div className="cta-row">
          <Link className="btn btn--primary" href="/">
            Go to home
          </Link>
        </div>
      </div>
    </section>
  );
}
