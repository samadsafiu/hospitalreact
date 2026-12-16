import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPatients } from "./patientStorage";

import "./Allpatients.css";

function Allpatients () {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setPatients(getPatients());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load patient records.");
    }
  }, []);

  const normalizedSearch = search.trim().toLowerCase();
  const filteredPatients = patients.filter((patient) =>
    [
      patient.id,
      patient.firstName,
      patient.lastName,
      patient.dateOfBirth,
      patient.gender,
      patient.phone,
      patient.email,
      patient.address,
      patient.emergencyContact,
      patient.reasonForVisit
    ]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(normalizedSearch))
  );

  return (
    <main className="patients">
      <header className="patients-head">
        <h1>All Patients</h1>
        <p>View all registered patient records.</p>
        <button
          className="back"
          type="button"
          onClick={() => navigate("/")}
        >
          ← Back to Dashboard
        </button>
      </header>

      {error && <p className="patient-error" role="alert">{error}</p>}

      {!error && patients.length > 0 && (
        <label className="search">
          <span>Search patients</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by ID, name, phone, or other details"
          />
        </label>
      )}

      {!error && patients.length === 0 && (
        <p className="patient-empty">No patients registered yet.</p>
      )}

      {!error && patients.length > 0 && filteredPatients.length === 0 && (
        <p className="patient-empty" role="status">No patients match your search.</p>
      )}

      {!error && filteredPatients.length > 0 && (
        <div className="patient-table-wrap">
          <table className="patient-table">
            <thead>
              <tr>
                <th scope="col">Patient ID</th>
                <th scope="col">Name</th>
                <th scope="col">Date of birth</th>
                <th scope="col">Gender</th>
                <th scope="col">Phone</th>
                <th scope="col">Email</th>
                <th scope="col">Address</th>
                <th scope="col">Emergency contact</th>
                <th scope="col">Reason for visit</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient, index) => (
                <tr key={patient.id || `${patient.phone}-${index}`}>
                  <td>{patient.id || "Not assigned"}</td>
                  <td>{patient.firstName} {patient.lastName}</td>
                  <td>{patient.dateOfBirth}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.email || "Not provided"}</td>
                  <td>{patient.address}</td>
                  <td>{patient.emergencyContact}</td>
                  <td>{patient.reasonForVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default Allpatients