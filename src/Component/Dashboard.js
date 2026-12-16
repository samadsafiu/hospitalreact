import redcross from "../pictureimages/redcross.png"
import { NavLink } from "react-router-dom"
import { getPatients } from "./patientStorage"

const availableDoctors = [
  { name: "Dr. SAFIU ABDULSAMAD", badge: "WAC-LIFE-CARE-DR-0293" },
  { name: "Dr. OLANIYI AYOMIDE", badge: "WAC-LIFE-CARE-DR-0294" },

]

const staffArrivals = [
  { name: "Nurse Judah", role: "Nurse on duty", time: "07:45 AM" },
  { name: "Reception Bassey", role: "Receptionist on duty", time: "08:00 AM" },

]

function Dashboard ({ appointments, appointmentError }) {
  const totalPatients = getPatients().length
  const userName = window.localStorage.getItem("Studentname") || "User"
  const totalAppointments = appointments.length
  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length
  const successfulAppointments = appointments.filter(
    (appointment) => appointment.status === "Successful"
  ).length

  return (
    <>
    <div className="dash">
      <strong className="title">DASHBOARD</strong>
      <p className="welcome">
        Welcome back, {userName}!
        </p>

      {appointmentError && <p className="book-error" role="alert">{appointmentError}</p>}

      <div className="stats">
        <div className="stat stat-primary">
          <div>
            <strong className="value">{totalPatients}</strong>
            <p className="label">Total Patients</p>
          </div>
        </div> 
        <div className="stat">
          <div>
            <strong className="value">{appointmentError ? "—" : totalAppointments}</strong>
            <p className="label">Appointments</p>
          </div>
        </div>
        <div className="stat">
          <div>
            <strong className="value">{appointmentError ? "—" : pendingAppointments}</strong>
            <p className="label">Pending Appointments</p>
          </div>
        </div>
        <div className="stat">
          <div>
            <strong className="value">{appointmentError ? "—" : successfulAppointments}</strong>
            <p className="label">Successful Appointments</p>
          </div>
        </div>
      </div>

<p className="section-title">QUICK ACTIONS</p>

  <div className="quick-actions">
    
        <NavLink className="action-link" to="/patients">
        <div className="action action-primary">
          <div className="action-content">
            <strong>
              <img className="action-icon" src={redcross} alt="Red Cross" />
            </strong>
            <p className="action-label">Register Patient</p>
          </div>
        </div> 
        </NavLink>
     
        <NavLink className="action-link" to="/appointments">
        <div className="action">
          <div className="action-content">
            <strong>
              <img className="action-icon" src={redcross} alt="Red Cross" />
            </strong>
            <p className="action-label">Book Appointment</p>
          </div>
        </div>
        </NavLink>
   
    


  


        <NavLink className="action-link" to="/reports">
          <div className="action">
            <div className="action-content">
              <strong>
                <img className="action-icon" src={redcross} alt="Red Cross" />
              </strong>
              <p className="action-label">View Doctor Availability</p>
            </div>
          </div>
        </NavLink>
        
      </div>
      
</div>
      <div className="lower-panels">
  <section className="staff-panel">
    <div className="staff-head">
      <h2>Staff Arrivals</h2>
      <span className="staff-count">{staffArrivals.length} present</span>
    </div>
    <p className="staff-note">Sample check-in times</p>
    <ul className="staff-list" aria-label="Staff arrivals">
      {staffArrivals.map((staff) => (
        <li className="staff-item" key={staff.name}>
          <div className="staff-info">
            <h3>{staff.name}</h3>
            <p>{staff.role}</p>
          </div>
          <time className="staff-time">{staff.time}</time>
        </li>
      ))}
    </ul>
        </section>

        <section className="doctor-group available-doctors">
          <h2>Available Doctors</h2>
          <ul>
            {availableDoctors.map((doctor) => (
              <li className="doctor-card" key={doctor.badge}>
                <div>
                  <h3>{doctor.name}</h3>
                  <p>Badge: {doctor.badge}</p>
                </div>
                <span className="badge available">Available</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

    </>
  )
}

export default Dashboard