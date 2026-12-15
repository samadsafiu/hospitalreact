import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the login form', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
  expect(screen.getByLabelText('Email address')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
});

test('opens the landing page with valid demo credentials', () => {
  window.localStorage.setItem('email', 'admin@carepoint.com');
  window.localStorage.setItem('password', 'admin123');
  render(<App />);

  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'admin@carepoint.com' },
  });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'admin123' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

  expect(screen.getByRole('heading', { name: /your hospital workspace/i })).toBeInTheDocument();
});
