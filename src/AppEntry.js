import { useState } from 'react';
import App from './App';
import Loginpage from './Component/Loginpage';

function AppEntry() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = (name) => {
    window.localStorage.setItem('Studentname', name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    window.localStorage.removeItem('Studentname');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Loginpage onLoginSuccess={handleLoginSuccess} />;
  }

  return <App onLogout={handleLogout} />;
}

export default AppEntry;
