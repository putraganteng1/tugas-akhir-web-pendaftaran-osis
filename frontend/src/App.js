import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PendaftaranPage from './pages/PendaftaranPage';
import DataUserPage from './pages/DataUserPage';
import './App.css'; 

// ... (imports)

function App() {
  return (
    <Router>
      <main>
        <Routes>
          <Route path="/" element={<LoginPage />} exact />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/pendaftaran" element={<PendaftaranPage />} />
          <Route path="/data-user" element={<DataUserPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
