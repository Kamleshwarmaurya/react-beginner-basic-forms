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

  if (!values.name.trim()) {
    errors.name = 'Name is required';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }

  return errors;
}
