import redcross from "./redcross.png"
import { NavLink } from "react-router-dom"
function Dashboard () {
  return (
    <>
    <div className="dashboard-page">
      <strong className="dashboard-title">DASHBOARD</strong>
      <p className="dashboard-welcome">
        Welcome back, {window.localStorage.getItem("Studentname")}👋 
        </p>

      <div className="dashboard-stats">
        <div className="dashboard-stat-card dashboard-stat-card-primary">
          <div>
            <strong className="dashboard-stat-value">0</strong>
            <p className="dashboard-stat-label">Total Patients</p>
          </div>
        </div> 
        <div className="dashboard-stat-card">
          <div>
            <strong className="dashboard-stat-value">0</strong>
            <p className="dashboard-stat-label">Appointments</p>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div>
            <strong className="dashboard-stat-value">0</strong>
            <p className="dashboard-stat-label">Waiting Patients</p>
          </div>
        </div>
      </div>

<p className="dashboard-section-title">QUICK ACTIONS</p>

  <div className="dashboard-quick-actions">
    
        <NavLink className="dashboard-action-link" to="/patients">
        <div className="dashboard-action-card dashboard-action-card-primary">
          <div className="dashboard-action-content">
            <strong>
              <img className="dashboard-action-icon" src={redcross} alt="Red Cross" />
            </strong>
            <p className="dashboard-action-label">Register Patient</p>
          </div>
        </div> 
        </NavLink>
     
        <NavLink className="dashboard-action-link" to="/appointments">
        <div className="dashboard-action-card">
          <div className="dashboard-action-content">
            <strong>
              <img className="dashboard-action-icon" src={redcross} alt="Red Cross" />
            </strong>
            <p className="dashboard-action-label">Book Appointment</p>
          </div>
        </div>
        </NavLink>
   
    


  


        <NavLink className="dashboard-action-link" to="/reports">
          <div className="dashboard-action-card">
            <div className="dashboard-action-content">
              <strong>
                <img className="dashboard-action-icon" src={redcross} alt="Red Cross" />
              </strong>
              <p className="dashboard-action-label">Add Patient Report</p>
            </div>
          </div>
        </NavLink>
        
      </div>
      
</div>
<div style={{width:"60%",height:"200px",backgroundColor:"#ffffff",borderRadius:"10px",display:"flex",boxShadow:"0px 4px 4px rgba(0, 0, 0, 0.25)",marginTop:"20px"}}>
<p style={{ }}>TODAY APPOINTMENT</p>







</div>

    </>
  )
}

export default Dashboard