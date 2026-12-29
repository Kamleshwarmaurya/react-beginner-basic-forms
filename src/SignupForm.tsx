import { useState, type ChangeEvent, type FormEvent } from 'react';
import { validate, type FieldName, type FormValues } from './validate';
import { errorText, inputBase, inputError, inputOk, labelClass, primaryButton, secondaryButton } from './styles';

const initialValues: FormValues = { name: '', email: '', password: '' };

export default function SignupForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [welcomeName, setWelcomeName] = useState<string | null>(null);

  // Derived on every render: no separate "errors" state to keep in sync.
  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(event: ChangeEvent<HTMLInputElement>) {
    const field = event.target.name as FieldName;
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true, password: true });
    if (!isValid) return;
    setWelcomeName(values.name.trim());
  }

  function reset() {
    setValues(initialValues);
    setTouched({});
    setWelcomeName(null);
  }

  /** The error to show for a field right now, or undefined. */
  function visibleError(field: FieldName) {
    return touched[field] ? errors[field] : undefined;
  }

  /** Shared props for each input: value, handlers, classes and ARIA wiring. */
  function fieldProps(field: FieldName) {
    const error = visibleError(field);
    return {
      id: field,
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? `${field}-error` : undefined,
      className: `${inputBase} ${error ? inputError : inputOk}`,
    };
  }

  function renderError(field: FieldName) {
    const error = visibleError(field);
    if (!error) return null;
    return (
      <p id={`${field}-error`} className={errorText}>
        {error}
      </p>
    );
  }

  if (welcomeName !== null) {
    return (
      <div className="space-y-4 text-center">
        <p role="status" className="rounded-lg bg-emerald-50 p-4 text-lg font-medium text-emerald-800 ring-1 ring-emerald-200">
          Welcome, {welcomeName}!
        </p>
        <button type="button" onClick={reset} className={secondaryButton}>
          Start again
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input type="text" autoComplete="name" {...fieldProps('name')} />
        {renderError('name')}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input type="email" autoComplete="email" {...fieldProps('email')} />
        {renderError('email')}
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input type="password" autoComplete="new-password" {...fieldProps('password')} />
        <p className="mt-1 text-xs text-slate-500">At least 8 characters.</p>
        {renderError('password')}
      </div>

      <button type="submit" disabled={!isValid} className={primaryButton}>
        Create account
      </button>
    </form>
  );
}
