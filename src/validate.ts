export type FormValues = {
  name: string;
  email: string;
  password: string;
};

export type FieldName = keyof FormValues;

/** One message per field that is currently invalid. A missing key means "this field is fine". */
export type FormErrors = Partial<Record<FieldName, string>>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Pure function: values in, errors out. No React here, so it is easy to test on its own.
 *
 * Messages the tests expect:
 *   name     → "Name is required"
 *   email    → "Email is required" / "Enter a valid email address"
 *   password → "Password is required" / "Password must be at least 8 characters"
 */
export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  // TODO: add a message to `errors` for each invalid field (use EMAIL_PATTERN for the email).
  void values;
  return errors;
}
