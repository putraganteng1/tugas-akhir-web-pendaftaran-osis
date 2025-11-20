import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

// Impor gambar background
import heroImage from '../assets/bg-osis.jpg';

// Impor gambar megaphone
import megaphoneImg from '../assets/megaphone.png'; 

const HomePage = () => {
  return (
    <>
      <style>{`
        .home-page-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          background-color: #f4f4f9;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          height: calc(100vh - 80px); 
          display: flex;
          align-items: center; 
          justify-content: flex-start; 
          overflow: hidden; 
          padding: 0; 
        }

        /* Gradasi Biru Overlay */
        .hero-gradient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right,
                      rgba(0, 32, 77, 0.9),
                      rgba(0, 32, 77, 0.5) 40%,
                      rgba(0, 32, 77, 0.2) 70%,
                      rgba(0, 32, 77, 0.05) 90%,
                      transparent 100%);
          z-index: 1;
        }

        .hero-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url(${heroImage});
          background-size: cover;
          background-position: center;
          z-index: 0; 
        }

        .yellow-decorative-box {
          position: absolute;
          background-color: #f9c80e;
          z-index: 3; 
        }

        .yellow-box-top-right {
          right: 0;
          top: 0;
          width: 60px;
          height: 140px;
        }

        .yellow-box-bottom-left {
          left: 0;
          bottom: 0;
          width: 60px;
          height: 140px;
        }

        /* Wrapper Konten Utama */
        .hero-content {
          position: relative;
          z-index: 2; 
          color: white;
          /* Geser ke kanan sesuai permintaan sebelumnya */
          padding-left: 8rem; 
          max-width: 700px; /* Lebar area konten */
        }

        .hero-content h1 {
          font-size: 3.8rem; 
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1rem;
          margin-top: 0;
          text-shadow: 2px 2px 5px rgba(0,0,0,0.3);
        }

        .hero-content p {
          font-size: 1.15rem;
          margin-bottom: 2.5rem;
          max-width: 480px; 
        }

        .cta-wrapper {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .cta-icon {
          width: 100px; 
          height: auto;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));
          animation: float 3s ease-in-out infinite;
        }

        .hero-btn {
          display: inline-block;
          padding: 1rem 3rem; 
          border: none;
          background-color: #f9c80e;
          color: #333;
          font-size: 1.25rem; 
          font-weight: 800;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        }

        .hero-btn:hover {
          background-color: #eab60c;
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.3);
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }

      `}</style>

      <div className="home-page-container">
        <Navbar />
        <header className="hero-section">
          <div className="hero-gradient-overlay"></div>

          <div className="yellow-decorative-box yellow-box-top-right"></div>
          <div className="yellow-decorative-box yellow-box-bottom-left"></div>

          <div className="hero-content">
            <h1>JADI BAGIAN<br/>DARI PERUBAHAN</h1>
            <p>Kembangkan potensimu, bangun relasi, dan ciptakan program terbaik untuk sekolah kita. Bergabunglah bersama OSIS SMK BPI sekarang juga!</p>
            
            {/* Wrapper baru untuk memisahkan Icon dan Tombol */}
            <div className="cta-wrapper">
              {/* Icon Megaphone (Di Luar Tombol) */}
              <img src={megaphoneImg} alt="Megaphone" className="cta-icon" />
              
              {/* Tombol Daftar (Hanya Teks) */}
              <Link to="/pendaftaran" className="hero-btn">
                DAFTAR SEKARANG!
              </Link>
            </div>

          </div>
        </header>
      </div>
    </>
  );
};

export default HomePage;