import { normalizeContact, validateContact, type ContactInput } from "../../lib/contact";

// Forwards a validated contact submission to the webhook named in CONTACT_WEBHOOK_URL.
// If that variable is not set, the route refuses the submission instead of discarding it.
// Personal details are not logged.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const JSON_HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };

function isContactInput(value: unknown): value is ContactInput {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return ["name", "email", "company", "role", "useCase", "website"].every(
    (k) => typeof v[k] === "string" || (k === "website" && v[k] === undefined),
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_request" }, { status: 400, headers: JSON_HEADERS });
  }
  if (!isContactInput(body)) {
    return Response.json({ ok: false, error: "invalid_request" }, { status: 400, headers: JSON_HEADERS });
  }

  // Honeypot: a filled hidden field means an automated form fill. Report success without forwarding.
  if (body.website && body.website.trim() !== "") {
    return Response.json({ ok: true }, { headers: JSON_HEADERS });
  }

  const errors = validateContact({ ...body, website: "" });
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "validation", errors }, { status: 422, headers: JSON_HEADERS });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503, headers: JSON_HEADERS });
  }

  try {
    const upstream = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...normalizeContact(body),
        source: "parmana-site contact form",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!upstream.ok) {
      return Response.json({ ok: false, error: "upstream" }, { status: 502, headers: JSON_HEADERS });
    }
    return Response.json({ ok: true }, { headers: JSON_HEADERS });
  } catch {
    return Response.json({ ok: false, error: "upstream" }, { status: 502, headers: JSON_HEADERS });
  }
}
