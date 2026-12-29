import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return {
    user,
    name: screen.getByLabelText('Name'),
    email: screen.getByLabelText('Email'),
    password: screen.getByLabelText('Password'),
    submit: screen.getByRole('button', { name: 'Create account' }),
  };
}

describe('SignupForm', () => {
  it('submit is disabled at first', () => {
    const { submit } = setup();
    expect(submit).toBeDisabled();
  });

  it('leaving name empty shows "Name is required" on blur', async () => {
    const { user, name } = setup();
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();

    await user.click(name);
    await user.tab();

    const error = screen.getByText('Name is required');
    expect(error).toBeInTheDocument();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAttribute('aria-describedby', error.id);
  });

  it('an invalid email shows an email error on blur', async () => {
    const { user, email } = setup();
    await user.type(email, 'not-an-email');
    expect(screen.queryByText('Enter a valid email address')).not.toBeInTheDocument();

    await user.tab();

    const error = screen.getByText('Enter a valid email address');
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveAttribute('aria-describedby', error.id);
  });

  it('the error clears when the field is fixed', async () => {
    const { user, email } = setup();
    await user.type(email, 'asha');
    await user.tab();
    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument();

    // Once touched, the error updates while typing — no second blur needed.
    await user.type(email, '@example.com');

    expect(screen.queryByText('Enter a valid email address')).not.toBeInTheDocument();
    expect(email).toHaveAttribute('aria-invalid', 'false');
  });

  it('a valid form enables submit and shows the welcome message', async () => {
    const { user, name, email, password, submit } = setup();
    await user.type(name, 'Asha');
    await user.type(email, 'asha@example.com');
    await user.type(password, 'short');
    expect(submit).toBeDisabled();

    await user.type(password, 'er-pass'); // now 12 characters
    expect(submit).toBeEnabled();

    await user.click(submit);
    expect(screen.getByRole('status')).toHaveTextContent('Welcome, Asha!');
  });
});
