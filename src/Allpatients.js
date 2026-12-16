import { useEffect, useState } from "react";
import { getPatients } from "./patientStorage";
import "./Allpatients.css";

function Allpatients () {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setPatients(getPatients());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load patient records.");
    }
  }, []);

  return (
    <main className="all-patients-page">
      <header className="all-patients-header">
        <h1>All Patients</h1>
        <p>View all registered patient records.</p>
      </header>

      {error && <p className="all-patients-error" role="alert">{error}</p>}

      {!error && patients.length === 0 && (
        <p className="all-patients-empty">No patients registered yet.</p>
      )}

      <div className="all-patients-list">
        {patients.map((patient, index) => (
          <article className="all-patients-card" key={`${patient.phone}-${index}`}>
            <h2>{patient.firstName} {patient.lastName}</h2>
            <dl>
              <div><dt>Date of birth</dt><dd>{patient.dateOfBirth}</dd></div>
              <div><dt>Gender</dt><dd>{patient.gender}</dd></div>
              <div><dt>Phone</dt><dd>{patient.phone}</dd></div>
              <div><dt>Email</dt><dd>{patient.email || "Not provided"}</dd></div>
              <div><dt>Address</dt><dd>{patient.address}</dd></div>
              <div><dt>Emergency contact</dt><dd>{patient.emergencyContact}</dd></div>
              <div><dt>Reason for visit</dt><dd>{patient.reasonForVisit}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Allpatients