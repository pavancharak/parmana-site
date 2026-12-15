"use client";

import { useId, useState, type FormEvent } from "react";
import { validateContact, type ContactErrors, type ContactInput } from "../lib/contact";
import { demoRequestMailto } from "../lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "failed"; reason: "not_configured" | "upstream" | "validation" | "network" };

const empty: ContactInput = { name: "", email: "", company: "", role: "", useCase: "", website: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const ids = {
    name: useId(), email: useId(), company: useId(), role: useId(), useCase: useId(), website: useId(), form: useId(),
  };

  function update<K extends keyof ContactInput>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as keyof ContactErrors]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      const first = Object.keys(found)[0];
      document.getElementById(ids[first as keyof typeof ids])?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (res.ok && data.ok) {
        setValues(empty);
        setStatus({ kind: "sent" });
        return;
      }
      if (data.error === "validation" && data.errors) setErrors(data.errors);
      const reason = data.error === "not_configured" ? "not_configured" : data.error === "validation" ? "validation" : "upstream";
      setStatus({ kind: "failed", reason });
    } catch {
      setStatus({ kind: "failed", reason: "network" });
    }
  }

  const field = (
    key: keyof Omit<ContactInput, "website">,
    label: string,
    opts: { type?: string; autoComplete?: string; textarea?: boolean; hint?: string; max?: number } = {},
  ) => {
    const id = ids[key];
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;
    const describedBy = [opts.hint ? hintId : null, errors[key] ? errorId : null].filter(Boolean).join(" ") || undefined;
    const common = {
      id,
      name: key,
      value: values[key],
      "aria-invalid": errors[key] ? true : undefined,
      "aria-describedby": describedBy,
      autoComplete: opts.autoComplete,
      required: true,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => update(key, e.target.value),
      className: `form-input${errors[key] ? " is-invalid" : ""}`,
    };
    return (
      <div className="form-field" key={key}>
        <label htmlFor={id} className="form-label">
          {label}
        </label>
        {opts.hint ? <p id={hintId} className="form-hint">{opts.hint}</p> : null}
        {opts.textarea ? (
          <textarea {...common} rows={5} maxLength={opts.max} />
        ) : (
          <input {...common} type={opts.type ?? "text"} maxLength={opts.max} />
        )}
        {errors[key] ? (
          <p id={errorId} className="form-error">{errors[key]}</p>
        ) : null}
      </div>
    );
  };

  return (
    <form id={ids.form} className="contact-form" onSubmit={onSubmit} noValidate aria-label="Contact Parmana">
      {field("name", "Full name", { autoComplete: "name", max: 100 })}
      {field("email", "Work email", { type: "email", autoComplete: "email", hint: "We reply from a company address. Use the email you work with.", max: 254 })}
      {field("company", "Company", { autoComplete: "organization", max: 150 })}
      {field("role", "Role", { autoComplete: "organization-title", max: 100 })}
      {field("useCase", "Business use case", {
        textarea: true,
        max: 1000,
        hint: "Describe the task an agent would perform, and the limit you would set. Do not include customer personal data.",
      })}

      {/* Honeypot: hidden from visitors and assistive technology. Real users never fill it. */}
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor={ids.website}>Leave this field empty</label>
        <input
          id={ids.website}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="button button-primary" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Request a demo"}
        </button>
        <p className="form-note">Your details are used only to reply about this inquiry.</p>
      </div>

      <div role="status" aria-live="polite" className="form-status">
        {status.kind === "sent" ? (
          <p className="form-success">Thank you. Your inquiry has been sent, and we will reply from a company address.</p>
        ) : null}
        {status.kind === "failed" ? (
          <div className="form-failure">
            <p>
              {status.reason === "not_configured"
                ? "The form cannot send messages on this site yet, so your inquiry was not sent."
                : status.reason === "validation"
                  ? "Some details need correcting. Check the fields above."
                  : status.reason === "network"
                    ? "The connection failed, so your inquiry was not sent. Try again, or send it by email below."
                    : "Your inquiry could not be sent. Try again, or send it by email below."}
            </p>
            <p>
              <a className="button button-ghost" href={demoRequestMailto}>Send the request by email</a>
            </p>
          </div>
        ) : null}
      </div>
    </form>
  );
}
