import { fireEvent, render, screen } from '@testing-library/react';
import AppEntry from './AppEntry';

beforeEach(() => {
  window.localStorage.clear();
});

test('renders the login form', () => {
  render(<AppEntry />);
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
  expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
  expect(screen.getByLabelText('Email address')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
});

test('opens the landing page with valid demo credentials', () => {
  window.localStorage.setItem('email', 'admin@carepoint.com');
  window.localStorage.setItem('password', 'admin123');
  const { unmount } = render(<AppEntry />);

  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'admin@carepoint.com' },
  });
  fireEvent.change(screen.getByLabelText('Full Name'), {
    target: { value: 'Demo User' },
  });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'admin123' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

  expect(screen.getByText('DASHBOARD')).toBeInTheDocument();
  expect(screen.getByText('Welcome back, Demo User!')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Log out' }));
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
  expect(window.localStorage.getItem('Studentname')).toBeNull();

  unmount();
  render(<AppEntry />);
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
});
