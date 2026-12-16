import { useState } from "react";
import { Link } from "react-router-dom";
import "./Allappointment.css";

const APPOINTMENT_STATUSES = ["Pending", "Successful", "Cancelled"];

function Allappointment({ appointments, appointmentError, onStatusChange }) {
  const [updateError, setUpdateError] = useState("");

  function handleStatusChange(appointmentId, status) {
    setUpdateError("");
    const updateError = onStatusChange(appointmentId, status);
    if (updateError) {
      setUpdateError(updateError);
    }
  }

  const error = appointmentError || updateError;

  return (
    <main className="appointments">
      <header className="appointments-head">
        <div>
          <h1>All Appointments</h1>
          <p>Review and update appointment status.</p>
        </div>
        <div className="appointment-actions">
          <Link className="create-link" to="/appointments">
            Book appointment
          </Link>
        </div>
      </header>

      {error && <p className="list-error" role="alert">{error}</p>}
      {!error && appointments.length === 0 && (
        <p className="list-empty">
          No appointments yet. <Link to="/appointments">Book the first appointment.</Link>
        </p>
      )}

      {!error && appointments.length > 0 && (
        <div className="list-table-wrap">
          <table className="list-table">
            <thead>
              <tr>
                <th scope="col">Appointment ID</th>
                <th scope="col">Patient ID</th>
                <th scope="col">Patient</th>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
                <th scope="col">Reason</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.id}</td>
                  <td>{appointment.patientId}</td>
                  <td>{appointment.patientName}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>{appointment.reason}</td>
                  <td>
                    <label className="status-select">
                      <span className="visually-hidden">Status for {appointment.patientName}</span>
                      <select
                        value={appointment.status}
                        onChange={(event) => handleStatusChange(appointment.id, event.target.value)}
                      >
                        {APPOINTMENT_STATUSES.map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default Allappointment;