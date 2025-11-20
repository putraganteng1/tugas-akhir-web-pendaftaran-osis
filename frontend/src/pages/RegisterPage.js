import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

// Pastikan path dan nama file logo sudah benar
import logo from '../assets/logo-smk-bpi.png'; 

const RegisterPage = () => {
  const [namaLengkap, setNamaLengkap] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        namaLengkap,
        email,
        password,
      });
      alert('Pendaftaran akun berhasil! Silakan login.');
      navigate('/');
} catch (error) {
    console.error(error);
    const message = error.response?.data?.message || 'Terjadi kesalahan. Coba lagi.';
    alert(message);
  }
  };

  return (
    <>
      {/* CSS DITEMPATKAN LANGSUNG DI SINI */}
      <style>{`
        .register-page {
          background-color: #e9e9e9;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .register-header {
          background-color: #00204d;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 3rem;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          border-bottom: 8px solid #f9c80e;
        }
        .register-header-logo img {
          height: 90px;
          padding: 5px;
        }
        .register-header h1 {
          font-size: 1.8rem;
          margin: 0;
          font-weight: 600;
        }
        .header-stripes {
          display: flex;
          gap: 8px;
          height: 50px;
        }
        .header-stripes .stripe {
          width: 15px;
          background-color: #f9c80e;
          transform: skew(-20deg);
        }
        /* Style untuk form, disesuaikan dari halaman login */
        .form-container {
          flex-grow: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }
        .form-card {
          background: #fff;
          padding: 2.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 450px;
          text-align: center;
        }
        .form-card h2 {
          font-size: 1.8rem;
          margin-top: 0;
          margin-bottom: 2rem;
          color: #333;
        }
        .form-group {
          margin-bottom: 1.5rem;
          text-align: left;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: #555;
        }
        .form-group input {
          width: 100%;
          padding: 0.8rem;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 1rem;
          box-sizing: border-box;
        }
        .btn-primary {
          width: 100%;
          padding: 1rem;
          border: none;
          background-color: #f9c80e;
          color: #333;
          font-size: 1rem;
          font-weight: bold;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-top: 1rem;
        }
        .btn-primary:hover {
          background-color: #eab60c;
        }
        .form-card p {
          margin-top: 1.5rem;
          color: #555;
        }
        .form-card p a {
          color: #0056b3;
          font-weight: bold;
          text-decoration: none;
        }
      `}</style>
      
      {/* KONTEN JSX KOMPONEN */}
      <div className="register-page">
        <header className="register-header">
          <div className="register-header-logo">
            <img src={logo} alt="Logo SMK BPI" />
          </div>
          <h1>BUAT AKUN OSIS BARU</h1>
          <div className="header-stripes">
            <div className="stripe"></div>
            <div className="stripe"></div>
            <div className="stripe"></div>
          </div>
        </header>

        <div className="form-container">
          <div className="form-card">
            <h2>Daftar Akun Baru</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nama lengkap</label>
                <input type="text" value={namaLengkap} onChange={(e) => setNamaLengkap(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn-primary">KONFIRMASI</button>
            </form>
            <p>
              Sudah punya akun? <Link to="/login">Login di sini</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;