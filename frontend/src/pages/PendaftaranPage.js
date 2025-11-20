import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo-smk-bpi.png'; 

// Daftar pilihan kelas
const classOptions = ['X PPLG', 'X TKJ', 'X MLPB', 'XI PPLG', 'XI TKJ', 'XI MPLB'];

const PendaftaranPage = () => {
  const [kelas, setKelas] = useState(''); 
  const [visiMisi, setVisiMisi] = useState('');
  const [noHp, setNoHp] = useState('');
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    // Cek login saat halaman dimuat
    if (!userInfo) {
      alert('Anda harus login untuk mengakses halaman ini.');
      navigate('/login'); // Hanya pindah ke login jika BELUM punya akun/session
    }
  }, [navigate, userInfo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!kelas) {
      alert('Silakan pilih kelas Anda.');
      return;
    }

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`, 
      },
    };

    try {
      await axios.post('http://localhost:5000/api/pendaftaran', {
        namaLengkap: userInfo.namaLengkap,
        kelas,
        visiMisi,
        noHp,
      }, config);
      
      alert('Pendaftaran berhasil dikirim!');
      navigate('/home'); 
      
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Gagal mengirim pendaftaran.');
    }
  };

  return (
    <>
      <style>{`
        .pendaftaran-page {
          background-color: #e9e9e9;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Header */
        .pendaftaran-header {
          background-color: #00204d;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 3rem;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          border-bottom: 8px solid #f9c80e;
        }
        .pendaftaran-header-logo img {
          height: 90px;
        }
        .pendaftaran-header-text {
          display: flex;
          flex-direction: column;
          text-align: left;
          line-height: 1.2;
        }
        .pendaftaran-header-text h2 {
          font-size: 1.8rem;
          margin: 0;
          font-weight: 600;
        }
        .pendaftaran-header-text h1 {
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

        /* Form Styling */
        .form-container {
          flex-grow: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 3rem 2rem; 
        }
        .form-card {
          background: #fff;
          padding: 3rem; 
          border-radius: 15px;
          box-shadow: 0 6px 25px rgba(0, 0, 0, 0.15); 
          width: 100%;
          max-width: 900px; 
        }
        .form-group {
          margin-bottom: 2rem; 
          text-align: left;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.8rem;
          font-weight: 700; 
          color: #555;
          text-transform: uppercase; 
          letter-spacing: 0.5px;
        }
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1rem; 
          border: 1px solid #aaa; 
          border-radius: 8px;
          font-size: 1rem;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }
        .form-group input:disabled {
          background-color: #f5f5f5;
          cursor: not-allowed;
          color: #777;
        }
        .form-group textarea {
          min-height: 150px; 
          resize: vertical;
        }
        
        /* Class Chip Styling */
        .class-chip-container {
          display: flex;
          flex-wrap: wrap;
          gap: 15px; 
        }
        .class-chip {
          background-color: #fff;
          border: 2px solid #ddd; 
          border-radius: 30px;
          padding: 0.6rem 1.5rem;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 600;
          color: #555;
          transition: all 0.3s ease;
        }
        
        /* EFEK HOVER: Teks dan Border jadi Kuning */
        .class-chip:hover {
          color: #f9c80e;        
          border-color: #f9c80e; 
          background-color: #fff;
          transform: translateY(-2px); 
        }
        
        /* Active State (Saat dipilih) */
        .class-chip.active {
          background-color: #f9c80e;
          color: #333; 
          border-color: #f9c80e;
          font-weight: bold;
          box-shadow: 0 4px 10px rgba(249, 200, 14, 0.4);
        }

        /* Button */
        .btn-primary {
          width: 100%;
          padding: 1.2rem; 
          border: none;
          background-color: #f9c80e;
          color: #333;
          font-size: 1.1rem;
          font-weight: 800;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-top: 1rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .btn-primary:hover {
          background-color: #eab60c;
          box-shadow: 0 4px 15px rgba(234, 182, 12, 0.4);
        }
      `}</style>
      
      <div className="pendaftaran-page">
        {/* Header */}
        <header className="pendaftaran-header">
          <div className="pendaftaran-header-logo">
            <img src={logo} alt="Logo SMK BPI" />
          </div>
          <div className="pendaftaran-header-text">
            <h2>Pendaftaran calon</h2>
            <h1>Pengurus OSIS SMK BPI BANDUNG</h1>
          </div>
          <div className="header-stripes">
            <div className="stripe"></div>
            <div className="stripe"></div>
            <div className="stripe"></div>
          </div>
        </header>

        {/* Form Container */}
        <div className="form-container">
          <div className="form-card">
            <form onSubmit={handleSubmit}>
              
              <div className="form-group">
                <label>NAMA LENGKAP</label>
                <input 
                  type="text" 
                  value={userInfo?.namaLengkap || ''} 
                  disabled 
                  readOnly
                />
              </div>
              
              <div className="form-group">
                <label>KELAS</label>
                <div className="class-chip-container">
                  {classOptions.map((option) => (
                    <button
                      type="button" 
                      key={option}
                      className={`class-chip ${kelas === option ? 'active' : ''}`}
                      onClick={() => setKelas(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>VISI MISI</label>
                <textarea 
                  value={visiMisi} 
                  onChange={(e) => setVisiMisi(e.target.value)} 
                  required
                  placeholder="Tuliskan visi dan misi Anda di sini..."
                ></textarea>
              </div>
              
              <div className="form-group">
                <label>No HP/WhatsApp</label>
                <input 
                  type="tel" 
                  value={noHp} 
                  onChange={(e) => setNoHp(e.target.value)} 
                  required 
                  placeholder="08xxxxxxxxxx"
                />
              </div>
              
              <button type="submit" className="btn-primary">KONFIRMASI</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default PendaftaranPage;