import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AppEntry from './AppEntry';
import Dashboard from './Component/Dashboard';
import Patient from './Component/Patient';
import Allpatients from './Component/Allpatients';
import Allappointment from './Component/Allappointment';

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

test('starts with empty login fields even when values were saved before refresh', () => {
  window.localStorage.setItem('Studentname', 'Saved User');
  window.localStorage.setItem('email', 'saved@example.com');
  window.localStorage.setItem('password', 'saved-password');

  renderApp();

  expect(screen.getByLabelText('Full Name')).toHaveValue('');
  expect(screen.getByLabelText('Email address')).toHaveValue('');
  expect(screen.getByLabelText('Password')).toHaveValue('');
});

test('does not sign in unless a first and last name are entered', () => {
  renderApp();

  fireEvent.change(screen.getByLabelText('Full Name'), {
    target: { value: 'Demo' },
  });
  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'admin@lifecare.com' },
  });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'adminlifecare' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

  expect(screen.getByRole('alert')).toHaveTextContent(
    'Enter your full name, including first and last name.'
  );
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
});

test('opens the landing page with valid demo credentials', () => {
  const { unmount } = renderApp();

  fireEvent.change(screen.getByLabelText('Email address'), {
    target: { value: 'admin@lifecare.com' },
  });
  fireEvent.change(screen.getByLabelText('Full Name'), {
    target: { value: 'Demo User' },
  });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'adminlifecare' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

  expect(screen.getByText('DASHBOARD')).toBeInTheDocument();
  expect(screen.getByText('Welcome back, Demo User!')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Register Patient/ })).toHaveAttribute('href', '/patients');
  expect(screen.getByRole('link', { name: /Book Appointment/ })).toHaveAttribute('href', '/appointments');
  expect(screen.getByRole('link', { name: /View Doctor Availability/ })).toHaveAttribute('href', '/reports');

  fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
  expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('link', { name: 'Patients' }));
  expect(screen.getByRole('heading', { name: 'Register Patient' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(screen.getByRole('link', { name: 'All Patients' }));
  expect(screen.getByRole('heading', { name: 'All Patients' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Back to Dashboard/ }));
  expect(screen.getByText('DASHBOARD')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Log out' }));
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
  expect(window.localStorage.getItem('Studentname')).toBeNull();

  unmount();
  renderApp();
  expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
});

test('shows staff arrival times on the dashboard', () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Dashboard appointments={[]} appointmentError="" />
    </MemoryRouter>
  );

  const staffList = screen.getByRole('list', { name: 'Staff arrivals' });
  expect(screen.getByRole('heading', { name: 'Staff Arrivals' })).toBeInTheDocument();
  expect(within(staffList).getByText('Nurse on duty')).toBeInTheDocument();
  expect(within(staffList).getByText('07:45 AM')).toBeInTheDocument();
  expect(within(staffList).getByText('Receptionist on duty')).toBeInTheDocument();
  expect(within(staffList).getByText('08:00 AM')).toBeInTheDocument();
});

test('counts successful appointments separately', () => {
  const appointments = [
    { status: 'Successful' },
    { status: 'Successful' },
    { status: 'Pending' },
    { status: 'Cancelled' },
  ];

  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Dashboard appointments={appointments} appointmentError="" />
    </MemoryRouter>
  );

  const stat = screen.getByText('Successful Appointments').parentElement;
  expect(within(stat).getByText('2')).toBeInTheDocument();
});

test('registers a patient directly in local storage with a unique ID', () => {
  window.localStorage.setItem('patients', JSON.stringify([{ id: 'WAC-LIFE-CARE1' }]));

  render(
    <MemoryRouter
      initialEntries={['/patients']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/patients" element={<Patient />} />
        <Route path="/allpatients" element={<p>Registration complete</p>} />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText('First Name'), { target: { value: 'Alex' } });
  fireEvent.change(screen.getByLabelText('Last Name'), { target: { value: 'Patient' } });
  fireEvent.change(screen.getByLabelText('Date of Birth'), { target: { value: '1990-01-02' } });
  fireEvent.change(screen.getByLabelText('Gender'), { target: { value: 'Other' } });
  fireEvent.change(screen.getByLabelText('Phone Number'), { target: { value: '1234567890' } });
  fireEvent.change(screen.getByLabelText('Home Address'), { target: { value: '1 Main Street' } });
  fireEvent.change(screen.getByLabelText('Emergency Contact'), { target: { value: '0987654321' } });
  fireEvent.change(screen.getByLabelText('Reason for Visit'), { target: { value: 'Checkup' } });
  fireEvent.click(screen.getByRole('button', { name: 'Register Patient' }));

  expect(screen.getByText('Registration complete')).toBeInTheDocument();
  expect(JSON.parse(window.localStorage.getItem('patients'))).toEqual(
    expect.arrayContaining([expect.objectContaining({
      firstName: 'Alex',
      id: 'WAC-LIFE-CARE2',
    })])
  );
});

test('does not show a clear patients action', () => {
  window.localStorage.setItem('patients', JSON.stringify([{ id: 'WAC-LIFE-CARE1', firstName: 'Alex', lastName: 'Patient' }]));

  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Allpatients />
    </MemoryRouter>
  );

  expect(screen.queryByRole('button', { name: 'Clear Patients' })).not.toBeInTheDocument();
  expect(screen.getByText('WAC-LIFE-CARE1')).toBeInTheDocument();
});

test('does not show a clear appointments action', () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Allappointment
        appointments={[{
          id: 'APPT-1',
          patientId: 'WAC-LIFE-CARE1',
          patientName: 'Alex Patient',
          date: '2026-12-17',
          time: '09:30',
          reason: 'Checkup',
          status: 'Pending',
        }]}
        appointmentError=""
        onStatusChange={() => ""}
      />
    </MemoryRouter>
  );

  expect(screen.queryByRole('button', { name: 'Clear Appointments' })).not.toBeInTheDocument();
  expect(screen.getByText('Alex Patient')).toBeInTheDocument();
});
