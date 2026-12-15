import React, { useState } from 'react';
import Loginpage from './Component/Loginpage';
import Landing from './Component/Landing';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return isLoggedIn
    ? <Landing onLogout={() => setIsLoggedIn(false)} />
    : <Loginpage onLoginSuccess={() => setIsLoggedIn(true)} />;
}

export default App;
