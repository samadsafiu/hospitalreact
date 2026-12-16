import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addPatient, getPatients } from "./patientStorage";
import "./Patient.css";

function createPatientId(patients) {
  const existingIds = new Set(
    patients
      .map((patient) => patient.id)
      .filter((id) => typeof id === "string")
  );
  const highestId = patients.reduce((highest, patient) => {
    const match = /^WAC-LIFE-CARE(\d+)$/.exec(patient.id || "");
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 0);

  let nextId = highestId + 1;
  while (existingIds.has(`WAC-LIFE-CARE${nextId}`)) {
    nextId += 1;
  }

  return `WAC-LIFE-CARE${nextId}`;
}

function Patient() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    emergencyContact: "",
    reasonForVisit: ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      addPatient({ ...formData, id: createPatientId(getPatients()) });
      navigate("/allpatients");

    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to register patient.");
    }
  }

  return (
    <div className="patient-page">

      <div className="patient-head">
        <div>
          <h1>Register Patient</h1>
          <p>Add a new patient to Lifecare.</p>
        </div>

        <button
          className="back"
          onClick={() => navigate("/")}
        >
          ← Back to Dashboard
        </button>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="block">
          <h3>Personal Information</h3>

          <div className="grid">

            <div className="field">
              <label htmlFor="first">First Name</label>
              <input
                type="text"
                id="first"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="last">Last Name</label>
              <input
                type="text"
                id="last"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="dob">Date of Birth</label>
              <input
                type="date"
                id="dob"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

          </div>
        </div>

        <div className="block">
          <h3>Contact Information</h3>

          <div className="grid">

            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email Address (Optional)</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />
            </div>

            <div className="field wide">
              <label htmlFor="address">Home Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter home address"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="emergency">Emergency Contact</label>
              <input
                type="tel"
                id="emergency"
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleChange}
                placeholder="Emergency contact number"
                required
              />
            </div>

          </div>
        </div>

        <div className="block">
          <h3>Visit Information</h3>

          <div className="field">
            <label htmlFor="reason">Reason for Visit</label>
            <textarea
              id="reason"
              name="reasonForVisit"
              value={formData.reasonForVisit}
              onChange={handleChange}
              placeholder="Briefly describe the reason for visit"
              rows="4"
              required
            />
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="buttons">
          <button
            type="button"
            className="cancel"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="submit"
          >
            Register Patient
          </button>
        </div>

      </form>
    </div>
  );
}

export default Patient;