import React from 'react';
import './Landing.css';
import heart from './heart.png';
function Landing({ onLogout }) {
  return (
    <main className="landing-page">
      <header className="landing-header">
        <div className="landing-brand">
          <span aria-hidden="true">
            <img style={{height:"20px"}} src={heart} alt="Heart icon" />
          </span>
         
          <strong>Lifecare</strong>
        
        </div>
        <button style={{color:"red"}} type="button" onClick={onLogout}>Log out</button>
      </header>

      {/* <section className="landing-content">
      </section> */}

      <section>
    <strong style={{fontSize:"30px",marginLeft:"10px"}}>DASHBOARD</strong>
    <p style={{marginLeft:"10px"}}>Welcome back, {window.localStorage.getItem("Studentname")}!</p>
  </section>
      {/* </section> */}
    </main>
  );
}

export default Landing;
