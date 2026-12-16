import { useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import heart from "./pictureimages/heart.png";
import redcross from "./pictureimages/redcross.png";
import Allappointment from "./Component/Allappointment";
import Allpatients from "./Component/Allpatients";
import Appointment from "./Component/Appointment";
import Dashboard from "./Component/Dashboard";
import Patient from "./Component/Patient";
import Report from "./Component/Report";
import Settings from "./Component/Settings";
import "./App.css";

const APPOINTMENTS_STORAGE_KEY = "appointments";
const APPOINTMENT_STATUSES = new Set(["Pending", "Successful", "Cancelled"]);

function readAppointments() {
  let savedAppointments;
  try {
    savedAppointments = window.localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
  } catch {
    return { appointments: [], error: "Unable to read saved appointment records." };
  }

  if (!savedAppointments) {
    return { appointments: [], error: "" };
  }

  let appointments;
  try {
    appointments = JSON.parse(savedAppointments);
  } catch {
    return { appointments: [], error: "Saved appointment records are invalid." };
  }

  if (!Array.isArray(appointments)) {
    return { appointments: [], error: "Saved appointment records are invalid." };
  }

  return { appointments, error: "" };
}

function App({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    window.localStorage.getItem("lifecare-theme") === "dark" ? "dark" : "light"
  );
  const [appointmentState, setAppointmentState] = useState(readAppointments);
  const { appointments, error: appointmentError } = appointmentState;

  function closeMenu() {
    setMenuOpen(false);
  }

  function changeTheme(nextTheme) {
    window.localStorage.setItem("lifecare-theme", nextTheme);
    setTheme(nextTheme);
  }

  function saveAppointments(nextAppointments) {
    try {
      window.localStorage.setItem(
        APPOINTMENTS_STORAGE_KEY,
        JSON.stringify(nextAppointments)
      );
    } catch {
      return "Unable to save appointment changes.";
    }

    setAppointmentState({ appointments: nextAppointments, error: "" });
    return "";
  }

  function addAppointment(appointment) {
    if (appointmentError) {
      return appointmentError;
    }

    const highestId = appointments.reduce((highest, savedAppointment) => {
      const match = /^APPT-(\d+)$/.exec(savedAppointment.id || "");
      return match ? Math.max(highest, Number(match[1])) : highest;
    }, 0);
    return saveAppointments([
      ...appointments,
      { ...appointment, id: `APPT-${highestId + 1}` }
    ]);
  }

  function changeAppointmentStatus(appointmentId, status) {
    if (!APPOINTMENT_STATUSES.has(status)) {
      return "Appointment status is invalid.";
    }
    if (appointmentError) {
      return appointmentError;
    }
    if (!appointments.some((appointment) => appointment.id === appointmentId)) {
      return "Appointment could not be found.";
    }

    return saveAppointments(appointments.map((appointment) =>
      appointment.id === appointmentId ? { ...appointment, status } : appointment
    ));
  }

  return (
    <main className="app" data-theme={theme}>
      <header className="top">
        <div className="brand">
          <span aria-hidden="true">
            <img style={{ height: "20px" }} src={heart} alt="" />
          </span>
          <strong>Lifecare</strong>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
      </header>

      {menuOpen && (
        <button
          className="backdrop"
          type="button"
          aria-label="Dismiss navigation overlay"
          onClick={closeMenu}
        />
      )}

      <aside
        id="menu"
        className={`side${menuOpen ? " open" : ""}`}
      >
        <div className="brand">
          <span aria-hidden="true">
            <img style={{ height: "20px" }} src={heart} alt="Heart icon" />
          </span>
          <strong>Lifecare</strong>
        </div>
        <nav>
          <ul>
            <li>
              <NavLink to="/" onClick={closeMenu}>
                <img style={{ height: "20px", marginRight: "10px" }} src={redcross} alt="" aria-hidden="true" />
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/patients" onClick={closeMenu}>
                <img style={{ height: "20px", marginRight: "10px" }} src={redcross} alt="" aria-hidden="true" />
                Patients
              </NavLink>
            </li>
            <li>
              <NavLink to="/allpatients" onClick={closeMenu}>
                <img style={{ height: "20px", marginRight: "10px" }} src={redcross} alt="" aria-hidden="true" />
                All Patients
              </NavLink>
            </li>
            <li>
              <NavLink to="/allappointments" onClick={closeMenu}>
                <img style={{ height: "20px", marginRight: "10px" }} src={redcross} alt="" aria-hidden="true" />
                All Appointments
              </NavLink>
            </li>
            <li>
              <NavLink to="/reports" onClick={closeMenu}>
                <img style={{ height: "20px", marginRight: "10px" }} src={redcross} alt="" aria-hidden="true" />
                Doctors
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings" onClick={closeMenu}>
                <img style={{ height: "20px", marginRight: "10px" }} src={redcross} alt="" aria-hidden="true" />
                Settings
              </NavLink>
            </li>
            <li>
              <button
                className="logout"
                type="button"
                onClick={() => {
                  closeMenu();
                  onLogout();
                }}
              >
                Log out
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      <section>
        <Routes>
          <Route
            path="/"
            element={<Dashboard appointments={appointments} appointmentError={appointmentError} />}
          />
          <Route path="/patients" element={<Patient />} />
          <Route
            path="/appointments"
            element={
              <Appointment
                onAddAppointment={addAppointment}
                appointmentError={appointmentError}
              />
            }
          />
          <Route
            path="/allappointments"
            element={
              <Allappointment
                appointments={appointments}
                appointmentError={appointmentError}
                onStatusChange={changeAppointmentStatus}
           
              />
            }
          />
          <Route path="/reports" element={<Report />} />
          <Route
            path="/settings"
            element={<Settings theme={theme} onThemeChange={changeTheme} />}
          />
          <Route path="/allpatients" element={<Allpatients />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </section>
    </main>
  );
}

export default App;
