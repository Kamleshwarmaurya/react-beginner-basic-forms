import { useState, type FormEvent } from 'react';
import { type FieldName, type FormValues } from './validate';
import { inputBase, inputOk, labelClass, primaryButton } from './styles';

const initialValues: FormValues = { name: '', email: '', password: '' };

export default function SignupForm() {
  // TODO: make every input controlled — keep `values` in state and update it in an onChange handler.
  const [values] = useState<FormValues>(initialValues);

  // TODO: keep a `touched` map ({ name: true, ... }) and set a field to true in its onBlur handler.

  // TODO: derive `errors` from `validate(values)` on every render (no extra state needed),
  //       and work out `isValid` from it.
  const isValid = false;

  // TODO: after a successful submit, show the welcome message instead of the form.

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: if the form is valid, remember the submitted name so the welcome message can show it.
  }

  // TODO: for each field, show the error only when the field is touched AND has an error.
  //       Give the error <p> an id (e.g. "name-error"), and on the input set
  //       aria-invalid and aria-describedby="name-error" while the error is visible.
  function fieldClass(_field: FieldName) {
    return `${inputBase} ${inputOk}`;
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input id="name" name="name" type="text" autoComplete="name" className={fieldClass('name')} />
        {/* TODO: name error here, e.g. <p id="name-error" className={errorText}>…</p> */}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className={fieldClass('email')} />
        {/* TODO: email error here */}
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          className={fieldClass('password')}
        />
        <p className="mt-1 text-xs text-slate-500">At least 8 characters.</p>
        {/* TODO: password error here */}
      </div>

      <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-sm text-slate-500">
        Starter: wire up the inputs, validation and errors in <code>SignupForm.tsx</code> and{' '}
        <code>validate.ts</code>. Current values: {JSON.stringify(values)}
      </p>

      <button type="submit" disabled={!isValid} className={primaryButton}>
        Create account
      </button>
    </form>
  );
}
