// Shared validation for the contact form. Used on the client for immediate feedback and on the
// server as the authority. Keep the rules identical in both places by importing this file.

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  role: string;
  useCase: string;
  website: string; // honeypot: real visitors leave this empty
};

export type ContactErrors = Partial<Record<keyof Omit<ContactInput, "website">, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const company = input.company.trim();
  const role = input.role.trim();
  const useCase = input.useCase.trim();

  if (name.length < 2) errors.name = "Enter your name.";
  else if (name.length > 100) errors.name = "Use 100 characters or fewer.";

  if (!email) errors.email = "Enter your work email address.";
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = "Enter an email address in the form name@company.com.";

  if (company.length < 2) errors.company = "Enter your company name.";
  else if (company.length > 150) errors.company = "Use 150 characters or fewer.";

  if (role.length < 2) errors.role = "Enter your role.";
  else if (role.length > 100) errors.role = "Use 100 characters or fewer.";

  if (useCase.length < 20) errors.useCase = "Describe the business use case in at least 20 characters.";
  else if (useCase.length > 1000) errors.useCase = "Use 1,000 characters or fewer.";

  return errors;
}

export function normalizeContact(input: ContactInput): Omit<ContactInput, "website"> {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    company: input.company.trim(),
    role: input.role.trim(),
    useCase: input.useCase.trim(),
  };
}
