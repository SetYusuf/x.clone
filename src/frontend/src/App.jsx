import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('auth_token');
    if (saved) setToken(saved);
  }, []);

  const handleSetToken = (t) => {
    if (t) {
      localStorage.setItem('auth_token', t);
      setToken(t);
    } else {
      localStorage.removeItem('auth_token');
      setToken(null);
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home token={token} setToken={handleSetToken} />} />
        <Route path="/login" element={<Login setToken={handleSetToken} />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
