import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppEntry from './AppEntry';

const renderApp = () => render(
  <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <AppEntry />
  </MemoryRouter>
);

beforeEach(() => {
  window.localStorage.clear();
});

test('renders the login form', () => {
  renderApp();
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
  expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
  expect(screen.getByLabelText('Email address')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
});

test('opens the landing page with valid demo credentials', () => {
  window.localStorage.setItem('email', 'admin@carepoint.com');
  window.localStorage.setItem('password', 'admin123');
  const { unmount } = renderApp();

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
  expect(screen.getByRole('link', { name: /Add Patient/ })).toHaveAttribute('href', '/patients');
  expect(screen.getByRole('link', { name: /Book Appointment/ })).toHaveAttribute('href', '/appointments');
  expect(screen.getByRole('link', { name: /Add Prescription/ })).toHaveAttribute('href', '/reports');

  fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
  expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('link', { name: /Patients/ }));
  expect(screen.getByText('PATIENTS')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');

  fireEvent.click(screen.getByRole('button', { name: 'Log out' }));
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
  expect(window.localStorage.getItem('Studentname')).toBeNull();

  unmount();
  renderApp();
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
});
