import heart from './heart.png'
import redcross from './redcross.png'
import {  NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import Dashboard from './Dashboard'
import Patient from './Component/Patient'
import Appointment from './Component/Appointment'
import Report from './Component/Report'
import Settings from './Component/Settings'
import Allpatients from './Allpatients'
import './App.css'
function App ({ onLogout }){
const [menuOpen, setMenuOpen] = useState(false)
const closeMenu = () => setMenuOpen(false)

return(
<>
 <main className="landing-page">
       <header className="mobile-header">
         <div className="landing-brand">
           <span aria-hidden="true">
             <img style={{height:"20px"}} src={heart} alt="" />
           </span>
           <strong>Lifecare</strong>
         </div>
         <button
           className="mobile-menu-toggle"
           type="button"
           aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
           aria-expanded={menuOpen}
           aria-controls="landing-sidebar"
           onClick={() => setMenuOpen(!menuOpen)}
         >
           <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
         </button>
       </header>
       {menuOpen && (
         <button
           className="landing-sidebar-backdrop"
           type="button"
           aria-label="Close navigation menu"
           onClick={closeMenu}
         />
       )}
       <aside id="landing-sidebar" className={`landing-sidebar${menuOpen ? ' is-open' : ''}`}>
         <div className="landing-brand">
           <span aria-hidden="true">
             <img style={{height:"20px"}} src={heart} alt="Heart icon" />
           </span>
           <strong>Lifecare</strong>
         </div>
         <nav>
           <ul>
             <li><NavLink to="/" onClick={closeMenu}><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Dashboard icon" />Dashboard</NavLink></li>
             <li><NavLink to="/patients" onClick={closeMenu}><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Patients icon" />Patients</NavLink></li>
             <li><NavLink to="/allpatients" onClick={closeMenu}><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="AllPatients icon" />All Patients</NavLink></li>
             <li><NavLink to="/appointments" onClick={closeMenu}><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Appointments icon" />Appointments</NavLink></li>
             <li><NavLink to="/reports" onClick={closeMenu}><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Reports icon" />Reports</NavLink></li>
             <li><NavLink to="/settings" onClick={closeMenu}><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Settings icon" />Settings</NavLink></li>
             <li><button className="landing-sidebar-logout" type="button" onClick={() => { closeMenu(); onLogout(); }}>Log out</button></li>
           </ul>
         </nav>
       </aside>
       <section>
     <Routes>
       <Route path="/" element={<Dashboard />} />
       <Route path="/patients" element={<Patient />} />
       <Route path="/appointments" element={<Appointment />} />
       <Route path="/reports" element={<Report />} />
       <Route path="/settings" element={<Settings />} />
       <Route path="/allpatients" element={<Allpatients />} />
       <Route path="*" element={<Navigate to="/" replace />} />
     </Routes>
   </section>
    
 </main>





</>
)

}

export default App