# Sign-up form with validation

**Level:** Beginner · **Stack:** React 19 + TypeScript + Vite + Tailwind

> You are on the **solution** branch. Switch to `main` for the starter.

Practise controlled inputs, a pure `validate()` function and "show errors after blur" UX in a small sign-up form.

## Open in StackBlitz

- Starter: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-basic-forms
- Solution: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-basic-forms/tree/solution

## Run locally

```bash
npm install
npm run start   # dev server
npm test        # Vitest + Testing Library
```

## Your task

Build a sign-up form with **name**, **email** and **password** (min 8 characters). Errors must not shout at the
user before they have touched a field: show an error once the field loses focus, then keep it in sync while they
type. The submit button stays disabled until the whole form is valid, and a successful submit shows
`Welcome, <name>!`.

## Requirements

- [ ] All three inputs are controlled (`value` + `onChange`, one `values` object in state)
- [ ] `validate(values)` in `validate.ts` returns an `errors` object (pure function, no React)
- [ ] A `touched` map is set in `onBlur`; a field's error shows only when it is touched and invalid
- [ ] Once touched, the error updates as the user types (errors are derived from `values` on every render)
- [ ] Invalid inputs get `aria-invalid="true"` and `aria-describedby` pointing at the error's `id`
- [ ] The "Create account" button is disabled until the form is valid
- [ ] On submit, show `Welcome, <name>!` in an element with `role="status"`

## Test cases

1. submit is disabled at first
2. leaving name empty shows "Name is required" on blur
3. an invalid email shows an email error on blur
4. the error clears when the field is fixed
5. a valid form enables submit and shows the welcome message

## Hints

- Controlled components: `value={values.email}` + `onChange={e => setValues(v => ({ ...v, [e.target.name]: e.target.value }))}`.
- Derived state: compute `const errors = validate(values)` during render instead of storing errors in state.
- `onBlur` + a `touched` map (`Partial<Record<FieldName, boolean>>`) decides *when* to show an error.
- Angular equivalent: Reactive Forms — `Validators.required` / `Validators.email` / `Validators.minLength(8)`,
  `control.touched && control.invalid` in the template, and `[disabled]="form.invalid"` (here: `form.valid` → `isValid`).
- Accessibility: `aria-invalid` and `aria-describedby` let screen readers announce the error.

## Files to work in

- `src/validate.ts` — the `validate()` function
- `src/SignupForm.tsx` — state, handlers, error markup and the success message
- `src/SignupForm.test.tsx` — the tests (read them, don't change them)

← Back to the [React practice index](https://github.com/Kamleshwarmaurya/react-practice-index)
