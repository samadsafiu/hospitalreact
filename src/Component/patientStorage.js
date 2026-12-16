const PATIENTS_STORAGE_KEY = "patients";

export function getPatients() {
  const savedPatients = window.localStorage.getItem(PATIENTS_STORAGE_KEY);
  if (!savedPatients) {
    return [];
  }

  let patients;
  try {
    patients = JSON.parse(savedPatients);
  } catch {
    throw new Error("Saved patient records are invalid.");
  }

  if (!Array.isArray(patients)) {
    throw new Error("Saved patient records are invalid.");
  }

  return patients;
}

export function addPatient(patient) {
  const patients = [...getPatients(), patient];
  window.localStorage.setItem(PATIENTS_STORAGE_KEY, JSON.stringify(patients));
}

