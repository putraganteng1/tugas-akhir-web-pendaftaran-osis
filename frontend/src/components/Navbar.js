import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo-smk-bpi.png'; 

const Navbar = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <>
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 3rem;
          background-color: #fff;
          height: 80px;
          box-sizing: border-box;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05); 
          position: relative;
          z-index: 10;
        }
        
        /* LOGO AREA */
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        .navbar-brand img {
          height: 80px;
        }
        .navbar-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }
        .navbar-brand-text span:first-child {
          font-weight: 800;
          color: #166E9A;
          font-size: 1rem;
        }
        .navbar-brand-text span:last-child {
          font-weight: 800;
          color: #166E9A;
          font-size: 1.1rem;
        }

        /* LINKS AREA */
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 1rem; /* Jarak antar tombol */
        }

        .navbar-links a {
          text-decoration: none;
          color: #4379FF;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 0.6rem 1.5rem; 
          border-radius: 50px; 
          border: 2px solid transparent; 
          transition: all 0.3s ease;
        }

        .navbar-links a:hover {
          border-color: #f9c80e;
          background-color: #f9c80e; 
          color: #00204d;
          transform: translateY(-2px); 
        }

        /* Tombol Logout */
        .btn-logout {
          background: transparent;
          border: 2px solid #ff4d4d;
          color: #ff4d4d;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          margin-left: 1rem;
        }
        .btn-logout:hover {
          background-color: #ff4d4d;
          color: white;
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar-brand">
          <img src={logo} alt="Logo SMK BPI" />
          <div className="navbar-brand-text">
            <span>SMK BPI BANDUNG</span>
            <span>OSIS</span>
          </div>
        </div>
        <div className="navbar-links">
          <Link to="/home">HOME</Link>
          <Link to="/pendaftaran">PENDAFTARAN</Link>
          <Link to="/data-user">DATA</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
          
          {userInfo ? (
            <button onClick={handleLogout} className="btn-logout">LOGOUT</button>
          ) : (
            <Link to="/login">LOGIN</Link>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;