import heart from './heart.png'
import redcross from './redcross.png'
import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Patient from './Component/Patient'
import Appointment from './Component/Appointment'
import Report from './Component/Report'
import Settings from './Component/Settings'
import './App.css'

function App ({ onLogout }){
return(
<>
 {/* <BrowserRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}> */}
 <main className="landing-page">
       <aside className="landing-sidebar">
         <div className="landing-brand">
           <span aria-hidden="true">
             <img style={{height:"20px"}} src={heart} alt="Heart icon" />
           </span>
           <strong>Lifecare</strong>
         </div>
         <nav>
           <ul>
             <li><NavLink to="/"><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Dashboard icon" />Dashboard</NavLink></li>
             <li><NavLink to="/patients"><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Patients icon" />Patients</NavLink></li>
             <li><NavLink to="/appointments"><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Appointments icon" />Appointments</NavLink></li>
             <li><NavLink to="/reports"><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Reports icon" />Reports</NavLink></li>
             <li><NavLink to="/settings"><img style={{height:"20px",marginRight:"10px"}} src={redcross} alt="Settings icon" />Settings</NavLink></li>
             <li><button className="landing-sidebar-logout" type="button" onClick={onLogout}>Log out</button></li>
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
       <Route path="*" element={<Navigate to="/" replace />} />
     </Routes>
   </section>
    
 </main>





</>
)

}

export default App