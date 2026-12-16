import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPatients } from "./patientStorage";
import "./Appointment.css";

function Appointment({ onAddAppointment, appointmentError }) {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patientKey: "",
    date: "",
    time: "",
    reason: ""
  });
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setPatients(getPatients());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load patients.");
    }
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentFormData) => ({ ...currentFormData, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const selectedPatient = patients.find((patient, index) =>
        (patient.id || `patient-${index + 1}`) === formData.patientKey
      );

      if (!selectedPatient) {
        throw new Error("Select a registered patient before booking an appointment.");
      }

      const saveError = onAddAppointment({
        patientId: selectedPatient.id || formData.patientKey,
        patientName: `${selectedPatient.firstName} ${selectedPatient.lastName}`.trim(),
        patientPhone: selectedPatient.phone,
        date: formData.date,
        time: formData.time,
        reason: formData.reason.trim(),
        status: "Pending"
      });
      if (saveError) {
        setError(saveError);
        return;
      }

      navigate("/allappointments");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to book appointment.");
    }
  }

  return (
    <main className="book-page">
      <header className="book-head">
        <div>
          <h1>Book Appointment</h1>
          <p>Schedule a visit for a registered patient.</p>
        </div>
        <Link className="list-link" to="/allappointments">
          View all appointments
        </Link>
      </header>

      {patients.length === 0 && !error && (
        <p className="book-notice">
          Register a patient before booking an appointment.{" "}
          <Link to="/patients">Register patient</Link>
        </p>
      )}

      <form className="book-form" onSubmit={handleSubmit}>
        <label>
          Patient
          <select
            name="patientKey"
            value={formData.patientKey}
            onChange={handleChange}
            required
            disabled={patients.length === 0}
          >
            <option value="">Select a patient</option>
            {patients.map((patient, index) => {
              const patientKey = patient.id || `patient-${index + 1}`;
              const patientName = `${patient.firstName} ${patient.lastName}`.trim();
              return (
                <option key={patientKey} value={patientKey}>
                  {patient.id ? `${patient.id} - ` : ""}{patientName}
                </option>
              );
            })}
          </select>
        </label>

        <div className="date-time">
          <label>
            Date
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Time
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <label>
          Reason for appointment
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows="4"
            required
          />
        </label>

        {(error || appointmentError) && (
          <p className="book-error" role="alert">{error || appointmentError}</p>
        )}

        <button type="submit" disabled={patients.length === 0 || Boolean(appointmentError)}>
          Book appointment
        </button>
      </form>
    </main>
  );
}

export default Appointment;
