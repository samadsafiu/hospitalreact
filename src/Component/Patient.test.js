import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Allpatients from "../Allpatients";
import Patient from "./Patient";

beforeEach(() => {
  window.localStorage.clear();
});

test("saves a registered patient and displays it on the all-patients page", () => {
  render(
    <MemoryRouter initialEntries={["/patients"]}>
      <Routes>
        <Route path="/patients" element={<Patient />} />
        <Route path="/allpatients" element={<Allpatients />} />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.change(screen.getByPlaceholderText("Enter first name"), {
    target: { value: "Avery" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter last name"), {
    target: { value: "Morgan" },
  });
  fireEvent.change(screen.getByLabelText("Date of Birth"), {
    target: { value: "1990-04-12" },
  });
  fireEvent.change(screen.getByLabelText("Gender"), {
    target: { value: "Other" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter phone number"), {
    target: { value: "555-0123" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter home address"), {
    target: { value: "10 Main Street" },
  });
  fireEvent.change(screen.getByPlaceholderText("Emergency contact number"), {
    target: { value: "555-0456" },
  });
  fireEvent.change(screen.getByPlaceholderText("Briefly describe the reason for visit"), {
    target: { value: "Annual checkup" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Register Patient" }));

  expect(screen.getByRole("heading", { name: "All Patients" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Avery Morgan" })).toBeInTheDocument();
  expect(screen.getByText("555-0123")).toBeInTheDocument();
  expect(JSON.parse(window.localStorage.getItem("patients"))).toHaveLength(1);
});
