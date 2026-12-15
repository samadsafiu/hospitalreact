import React, { useState } from 'react';
import heart from '../heart.png';
import './Loginpage.css';

function Loginpage({ onLoginSuccess }) {
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState(() => window.localStorage.getItem('Studentname') || '');
  const [email, setEmail] = useState(() => {
    const storedEmail = window.localStorage.getItem('email') || 'admin@carepoint.com';
    window.localStorage.setItem('email', storedEmail);
    return storedEmail;
  });
  const [password, setPassword] = useState(() => {
    const storedPassword = window.localStorage.getItem('password') || 'admin123';
    window.localStorage.setItem('password', storedPassword);
    return storedPassword;
  });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const storedEmail = window.localStorage.getItem('email');
    const storedPassword = window.localStorage.getItem('password');

    if (
      email.toLowerCase() === (storedEmail || '').toLowerCase()
      && password === (storedPassword || '')
    ) {
      setError('');
      onLoginSuccess(fullName.trim());
      return;
    }
    setError('Incorrect email or password.');
  };

  return (
    <main className="login-page">
      <section className="login-section">
      <div style={{display:"flex", alignItems:"center",marginTop:"30px",marginLeft:"10px"}}>
            <div className="landing-brand">
          <span aria-hidden="true">
            <img style={{height:"20px"}} src={heart} alt="Heart icon" />
          </span>
          <strong>Lifecare</strong>
        </div>
      </div>
      <div>
      <img style={{display:"flex", alignItems:"center",justifySelf:"center"}} src={heart} alt="Lifecare" />
      </div>  
     
      </section>

      <section className="login-section2">
        <div className="login-card">
          <h1>Sign in to your account</h1>

          <form onSubmit={handleSubmit}>
            <label className="form-label" htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="FULL NAME"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
            />

            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {error && <p className="login-error" role="alert">{error}</p>}

            <button className="login-submit" type="submit">Sign in</button>
          </form>
    <p style={{marginLeft:"10px"}}>Your trusted healthcare companion.</p>

        </div>
      </section>
    </main>
  );
}

export default Loginpage;
