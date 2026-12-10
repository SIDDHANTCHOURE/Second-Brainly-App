import { z } from "zod";

export const authSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required.")
});

export const signupSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please enter a valid email address.")
    .max(254, "Email is too long.")
    .transform((email) => email.toLowerCase()),
  password: z
    .string()
    .min(8, "Password must contain at least 8 characters.")
    .max(128, "Password cannot exceed 128 characters.")
    .regex(/[a-z]/, "Password must contain a lowercase letter.")
    .regex(/[A-Z]/, "Password must contain an uppercase letter.")
    .regex(/[0-9]/, "Password must contain a number.")
    .regex(/[^a-zA-Z0-9]/, "Password must contain a special character.")
}).strict();

export type AuthFieldErrors = Partial<Record<"email" | "password", string>>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function getAuthApiError(response: unknown): {
  fieldErrors: AuthFieldErrors;
  message?: string;
} {
  if (!isRecord(response)) {
    return { fieldErrors: {} };
  }

  const fieldErrors: AuthFieldErrors = {};
  const backendError = isRecord(response.error) ? response.error : undefined;
  const issues = Array.isArray(backendError?.issues) ? backendError.issues : [];

  for (const issue of issues) {
    if (!isRecord(issue) || !Array.isArray(issue.path) || typeof issue.message !== "string") {
      continue;
    }

    const field: unknown = issue.path[0];
    if (
      typeof field === "string" &&
      (field === "email" || field === "password") &&
      !fieldErrors[field]
    ) {
      fieldErrors[field] = issue.message;
    }
  }

  const message =
    typeof response.message === "string"
      ? response.message
      : typeof response.msg === "string"
        ? response.msg
        : undefined;

  return { fieldErrors, message };
}
