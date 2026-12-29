import SignupForm from './SignupForm';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Sign-up form with validation</h1>
        <p className="mt-1 text-sm text-slate-600">
          Controlled inputs, errors on blur, and a submit button that waits for a valid form.
        </p>
        <div className="mt-6">
          <SignupForm />
        </div>
      </div>
    </main>
  );
}
