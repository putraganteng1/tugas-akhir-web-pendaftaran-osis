import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

import heroImage from '../assets/bg-osis.jpg';
import megaphoneImg from '../assets/megaphone.png';
import fotoPaslon1 from '../assets/paslon1.jpg';
import fotoPaslon2 from '../assets/paslon2.jpg';
import schoolBgImage from '../assets/gedung-bpi.jpg';

const HomePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Data Kandidat
  const candidates = [
    {
      id: "01",
      ketua: "Siti Nurhaliza",
      wakil: "Bunga Citra",
      foto: fotoPaslon1,
      visi: "Mewujudkan OSIS yang Cerdas, Kreatif, dan Berakhlak.",
      misi: ["Mengaktifkan mading digital.", "Event olahraga rutin.", "Lingkungan bersih."]
    },
    {
      id: "02",
      ketua: "Dimas Anggara",
      wakil: "Aditya Pratama",
      foto: fotoPaslon2,
      visi: "Menjadikan OSIS jembatan aspirasi modern.",
      misi: ["Kotak saran digital.", "Pelatihan leadership.", "Studi banding OSIS."]
    }
  ];

  // --- LOGIKA VOTING ---
  const handleVote = async (kandidatNo, namaKetua) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    
    if (!userInfo) {
      alert("Silakan LOGIN terlebih dahulu untuk melakukan voting!");
      navigate('/login');
      return;
    }

    const confirm = window.confirm(`Apakah Anda yakin ingin memilih Paslon ${kandidatNo} (${namaKetua})?\nPilihan tidak dapat diubah.`);
    
    if (confirm) {
      setLoading(true);
      try {
        const config = {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        };
        await axios.post('http://localhost:5000/api/vote', { kandidatNo }, config);
        alert("BERHASIL! Terima kasih telah menggunakan hak pilih Anda.");
      } catch (error) {
        const message = error.response?.data?.message || "Gagal melakukan voting.";
        alert(message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <style>{`
        /* GLOBAL RESET */
        .home-page-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          background-color: #f4f4f9;
        }

        .hero-section {
          position: relative;
          height: calc(100vh - 80px); 
          display: flex;
          align-items: center; 
          justify-content: flex-start; 
          overflow: hidden; 
          padding: 0; 
        }
        .hero-gradient-overlay {
          position: absolute; top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(to right, rgba(0, 32, 77, 0.9), rgba(0, 32, 77, 0.5) 40%, rgba(0, 32, 77, 0.2) 70%, rgba(0, 32, 77, 0.05) 90%, transparent 100%);
          z-index: 1;
        }
        .hero-section::before {
          content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
          background-image: url(${heroImage}); background-size: cover; background-position: center; z-index: 0; 
        }
        .yellow-decorative-box { position: absolute; background-color: #f9c80e; z-index: 3; }
        .yellow-box-top-right { right: 0; top: 0; width: 60px; height: 140px; }
        .yellow-box-bottom-left { left: 0; bottom: 0; width: 60px; height: 140px; }
        
        .hero-content {
          position: relative; z-index: 2; color: white; padding-left: 8rem; max-width: 700px; 
        }
        .hero-content h1 {
          font-size: 3.8rem; font-weight: 900; line-height: 1.1; margin-bottom: 1rem; margin-top: 0; text-shadow: 2px 2px 5px rgba(0,0,0,0.3);
        }
        .hero-content p { font-size: 1.15rem; margin-bottom: 2.5rem; max-width: 480px; }
        
        .cta-wrapper { display: flex; align-items: center; gap: 20px; }
        .cta-icon { width: 100px; height: auto; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3)); animation: float 3s ease-in-out infinite; }
        .hero-btn { display: inline-block; padding: 1rem 3rem; border: none; background-color: #f9c80e; color: #333; font-size: 1.25rem; font-weight: 800; border-radius: 50px; cursor: pointer; transition: all 0.3s ease; text-decoration: none; box-shadow: 0 4px 10px rgba(0,0,0,0.2); }
        .hero-btn:hover { background-color: #eab60c; transform: translateY(-3px); box-shadow: 0 6px 15px rgba(0,0,0,0.3); }
        @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0px); } }

        .section-title-container {
            background-color: #fff;
            text-align: center;
            padding: 4rem 1rem 2rem 1rem; /* Padding atas lebih besar */
            z-index: 5;
            position: relative;
        }
        
        .title-main {
            color: #f9c80e;
            font-size: 2.5rem;
            font-weight: 900;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: 2px;
        }
        
        .title-sub {
            color: #00204d;
            font-size: 2rem;
            font-weight: 800;
            margin: 0.5rem 0 0 0;
            text-transform: uppercase;
        }

        .voting-section {
            position: relative;
            padding: 2rem 2rem 6rem 2rem;
            /* Background Gedung Sekolah dengan Overlay Gelap */
            background: linear-gradient(rgba(92, 112, 141, 0.9), rgba(0, 32, 77, 0.95)), url(${schoolBgImage});
            background-size: cover;
            background-position: center;
            background-attachment: fixed;
            min-height: 80vh;
        }

        .voting-instruction {
            text-align: center;
            color: #ddd;
            font-size: 1.1rem;
            margin-bottom: 4rem;
            font-style: italic;
        }

        .candidates-grid {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 3rem;
        }

        /* KARTU KANDIDAT BARU */
        .candidate-card {
            background: white;
            width: 100%;
            max-width: 380px;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0,0,0,0.4);
            position: relative;
            margin-top: 30px; /* Ruang untuk gambar pop-up */
            display: flex;
            flex-direction: column;
        }

        /* Header Biru Melengkung */
        .card-header-curved {
            background-color: #00204d;
            height: 120px;
            width: 100%;
            /* Membuat lengkungan */
            border-bottom-left-radius: 50% 30px;
            border-bottom-right-radius: 50% 30px;
            position: relative;
        }

        /* Badge Nomor Urut */
        .candidate-number {
            position: absolute;
            top: 15px;
            left: 15px;
            width: 50px;
            height: 50px;
            background-color: #f9c80e;
            color: #00204d;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            font-weight: 900;
            border: 3px solid white;
            box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        }

        /* Foto Kandidat */
        .candidate-img-container {
            width: 100%;
            display: flex;
            justify-content: center;
            margin-top: -90px; /* Menarik gambar ke atas agar menimpa header */
            position: relative;
            z-index: 2;
        }

        .candidate-img {
            width: 180px;
            height: 180px;
            object-fit: cover;
            border-radius: 50%; /* Membuat foto bulat */
            border: 5px solid white;
            box-shadow: 0 8px 16px rgba(0,0,0,0.2);
            background-color: #eee;
        }

        /* Body Kartu */
        .card-body {
            padding: 1.5rem 2rem 2rem 2rem;
            text-align: center;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
        }

        .names-area h3 {
            color: #00204d;
            margin: 0.2rem 0;
            font-size: 1.3rem;
            font-weight: 800;
        }
        
        .role-label {
            display: block;
            font-size: 0.85rem;
            color: #777;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 5px;
        }

        .separator {
            color: #f9c80e;
            font-weight: bold;
            font-size: 1.2rem;
            margin: 0.5rem 0;
        }

        .visi-misi-area {
            text-align: left;
            margin-top: 1.5rem;
            background-color: #f8f9fa;
            padding: 1rem;
            border-radius: 10px;
            font-size: 0.9rem;
            flex-grow: 1;
        }

        .vm-label {
            font-weight: 800;
            color: #00204d;
        }

        .btn-vote {
            margin-top: 1.5rem;
            width: 100%;
            padding: 1rem;
            background-color: #00204d;
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 1.1rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }

        .btn-vote:hover {
            background-color: #f9c80e; /* Background Kuning */
            color: #00204d; /* Teks Biru Tua */
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(249, 200, 14, 0.4);
        }

        .btn-vote:disabled {
            background-color: #ccc;
            cursor: not-allowed;
        }

        /* Responsive */
        @media (max-width: 768px) {
           .title-main { font-size: 2rem; }
           .title-sub { font-size: 1.5rem; }
           .hero-content { padding-left: 2rem; padding-right: 2rem; text-align: center; }
           .cta-wrapper { justify-content: center; }
        }

      `}</style>

      <div className="home-page-container">
        <Navbar />
        
        {/* === 1. HERO SECTION (TETAP) === */}
        <header className="hero-section">
          <div className="hero-gradient-overlay"></div>
          <div className="yellow-decorative-box yellow-box-top-right"></div>
          <div className="yellow-decorative-box yellow-box-bottom-left"></div>

          <div className="hero-content">
            <h1>JADI BAGIAN<br/>DARI PERUBAHAN</h1>
            <p>Kembangkan potensimu, bangun relasi, dan ciptakan program terbaik untuk sekolah kita. Bergabunglah bersama OSIS SMK BPI sekarang juga!</p>
            <div className="cta-wrapper">
              <img src={megaphoneImg} alt="Megaphone" className="cta-icon" />
              <Link to="/pendaftaran" className="hero-btn">
                DAFTAR SEKARANG!
              </Link>
            </div>
          </div>
        </header>


        {/* === 2. JUDUL PEMISAH (BARU) === */}
        <section className="section-title-container">
            <h2 className="title-main">PILIH KETUA OSIS</h2>
            <h3 className="title-sub">SMK BPI BANDUNG</h3>
        </section>


        {/* === 3. VOTING SECTION (REDESIGN) === */}
        <section className="voting-section">
            <p className="voting-instruction">
                "Gunakan hak suaramu dengan bijak! Satu akun hanya dapat memilih satu kali."
            </p>

            <div className="candidates-grid">
                {candidates.map((kandidat) => (
                    <div className="candidate-card" key={kandidat.id}>
                        {/* Header Biru Melengkung */}
                        <div className="card-header-curved">
                            <div className="candidate-number">{kandidat.id}</div>
                        </div>

                        {/* Foto Kandidat (Bulat & Menimpa Header) */}
                        <div className="candidate-img-container">
                            <img src={kandidat.foto} alt={`Kandidat ${kandidat.id}`} className="candidate-img" />
                        </div>

                        {/* Isi Kartu */}
                        <div className="card-body">
                            <div className="names-area">
                                <span className="role-label">Calon Ketua</span>
                                <h3>{kandidat.ketua}</h3>
                                
                                <div className="separator">&</div>
                                
                                <span className="role-label">Calon Wakil</span>
                                <h3>{kandidat.wakil}</h3>
                            </div>

                            <div className="visi-misi-area">
                                <span className="vm-label">Visi:</span>
                                <p style={{marginTop: '0.2rem', fontStyle: 'italic'}}>"{kandidat.visi}"</p>
                                
                                <span className="vm-label">Misi:</span>
                                <ul style={{paddingLeft: '20px', margin: '0.5rem 0 0 0'}}>
                                    {kandidat.misi.map((m, i) => (
                                        <li key={i} style={{marginBottom: '5px'}}>{m}</li>
                                    ))}
                                </ul>
                            </div>

                            <button 
                                className="btn-vote"
                                onClick={() => handleVote(kandidat.id, kandidat.ketua)}
                                disabled={loading}
                            >
                                {loading ? "Memproses..." : <><span>🗳️</span> VOTE SEKARANG</>}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>

      </div>
    </>
  );
};

export default HomePage;