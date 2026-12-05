"use client";

import { useId, useState, type FormEvent } from "react";
import { bookingUrl } from "../lib/site";

export const inquiryTypes = [
  "Enterprise inquiry",
  "Partnership inquiry",
  "Research collaboration",
  "Something else",
] as const;

type Values = {
  name: string;
  email: string;
  organization: string;
  role: string;
  inquiryType: string;
  workflow: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const emptyValues: Values = {
  name: "",
  email: "",
  organization: "",
  role: "",
  inquiryType: inquiryTypes[0],
  workflow: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = "Enter your name.";
  if (!v.email.trim()) errors.email = "Enter your work email address.";
  else if (!emailPattern.test(v.email.trim())) errors.email = "Enter an email address in the form name@company.com.";
  if (!v.organization.trim()) errors.organization = "Enter your organization.";
  if (!v.workflow.trim()) errors.workflow = "Describe the workflow where an AI agent or software would act.";
  else if (v.workflow.trim().length < 20) errors.workflow = "Add a little more detail, at least 20 characters.";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<string>("");
  const id = useId();
  const field = (name: keyof Values) => `${id}-${name}`;

  function update(name: keyof Values, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("Please fix the highlighted fields.");
      const firstInvalid = Object.keys(found)[0] as keyof Values;
      document.getElementById(field(firstInvalid))?.focus();
      return;
    }
    // Prefill the existing booking page. Keep the note short; the booking page takes the rest.
    const notes = [
      `Inquiry type: ${values.inquiryType}`,
      `Organization: ${values.organization.trim()}`,
      `Role: ${values.role.trim() || "not given"}`,
      `Workflow: ${values.workflow.trim()}`,
    ]
      .join("\n")
      .slice(0, 1000);
    const params = new URLSearchParams({
      name: values.name.trim(),
      email: values.email.trim(),
      notes,
    });
    window.open(`${bookingUrl}?${params.toString()}`, "_blank", "noopener,noreferrer");
    setStatus(
      "Your booking page opened in a new tab with these details filled in. Nothing was sent to Parmana Systems from this page itself.",
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby={`${id}-status`}>
      <div className="form-grid">
        <Field label="Name" name={field("name")} error={errors.name}>
          <input
            id={field("name")}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${field("name")}-error` : undefined}
            required
          />
        </Field>
        <Field label="Work email" name={field("email")} error={errors.email}>
          <input
            id={field("email")}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${field("email")}-error` : undefined}
            required
          />
        </Field>
        <Field label="Organization" name={field("organization")} error={errors.organization}>
          <input
            id={field("organization")}
            name="organization"
            autoComplete="organization"
            value={values.organization}
            onChange={(e) => update("organization", e.target.value)}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? `${field("organization")}-error` : undefined}
            required
          />
        </Field>
        <Field label="Your role" name={field("role")}>
          <input
            id={field("role")}
            name="role"
            autoComplete="organization-title"
            value={values.role}
            onChange={(e) => update("role", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Type of inquiry" name={field("inquiryType")}>
        <select
          id={field("inquiryType")}
          name="inquiryType"
          value={values.inquiryType}
          onChange={(e) => update("inquiryType", e.target.value)}
        >
          {inquiryTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="The workflow where AI or software would act" name={field("workflow")} error={errors.workflow}>
        <textarea
          id={field("workflow")}
          name="workflow"
          rows={6}
          value={values.workflow}
          onChange={(e) => update("workflow", e.target.value)}
          aria-invalid={Boolean(errors.workflow)}
          aria-describedby={`${field("workflow")}-hint${errors.workflow ? ` ${field("workflow")}-error` : ""}`}
          placeholder="For example: our support agent issues refunds up to a limit, and we want to know which refunds need a person to approve them."
          required
        />
        <span id={`${field("workflow")}-hint`} className="field-hint">
          Describe what the action is, who decides it and what could go wrong. Do not include customer personal data.
        </span>
      </Field>

      <div className="form-actions">
        <button type="submit" className="button button-primary">Continue to booking</button>
        <p id={`${id}-status`} className="form-status" role="status" aria-live="polite">{status}</p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`field${error ? " field-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error ? <span id={`${name}-error`} className="field-error-text">{error}</span> : null}
    </div>
  );
}
