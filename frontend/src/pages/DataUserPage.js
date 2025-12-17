import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import logo from '../assets/logo-smk-bpi.png';

const DataUserPage = () => {
  const navigate = useNavigate();
  const [dataPendaftar, setDataPendaftar] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk Edit
  const [isEditing, setIsEditing] = useState(false);
  const [currentData, setCurrentData] = useState(null); // Data yang sedang diedit

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // 1. FUNGSI AMBIL DATA (READ)
  const fetchData = async () => {
    if (!userInfo) {
      alert("Harap login terlebih dahulu.");
      navigate('/login');
      return;
    }

    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };
      // Pastikan endpoint ini benar di backend Anda
      const { data } = await axios.get('http://localhost:5000/api/pendaftaran', config);
      setDataPendaftar(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      alert("Gagal mengambil data user.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [navigate]);

  // 2. FUNGSI DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      try {
        const config = {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        };
        await axios.delete(`http://localhost:5000/api/pendaftaran/${id}`, config);
        
        // Hapus dari state tanpa refresh halaman
        setDataPendaftar(dataPendaftar.filter((item) => item._id !== id));
        alert("Data berhasil dihapus.");
      } catch (error) {
        alert("Gagal menghapus data.");
        console.error(error);
      }
    }
  };

  // 3. FUNGSI BUKA MODAL EDIT
  const handleEditClick = (user) => {
    setCurrentData(user); // Isi form dengan data yang dipilih
    setIsEditing(true);   // Munculkan modal
  };

  // 4. FUNGSI SIMPAN UPDATE
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };
      
      await axios.put(`http://localhost:5000/api/pendaftaran/${currentData._id}`, currentData, config);
      
      alert("Data berhasil diperbarui!");
      setIsEditing(false); // Tutup modal
      fetchData(); // Ambil data terbaru
    } catch (error) {
      alert("Gagal update data.");
      console.error(error);
    }
  };

  // Helper untuk ubah input di form edit
  const handleEditChange = (e) => {
    setCurrentData({ ...currentData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <style>{`
        .data-user-page {
          background-color: #f4f4f9;
          min-height: 100vh;
        }
        
        /* HEADER STYLE */
        .page-header {
            background-color: #00204d;
            color: white;
            padding: 1rem 3rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 5px solid #f9c80e;
        }
        .header-title h1 { margin: 0; font-size: 1.8rem; }
        .header-title p { margin: 0; font-size: 0.9rem; color: #ccc; }

        /* CONTAINER TABLE */
        .table-container {
            padding: 3rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        .custom-table {
            width: 100%;
            border-collapse: collapse;
            background: white;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            border-radius: 10px;
            overflow: hidden;
        }
        .custom-table thead {
            background-color: #00204d;
            color: white;
        }
        .custom-table th, .custom-table td {
            padding: 1rem;
            text-align: left;
            border-bottom: 1px solid #eee;
        }
        .custom-table th { text-transform: uppercase; font-size: 0.9rem; letter-spacing: 1px; }
        .custom-table tr:hover { background-color: #f1f1f1; }
        
        /* BUTTONS */
        .action-btn {
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            margin-right: 5px;
            transition: 0.3s;
        }
        .btn-edit { background-color: #f9c80e; color: #00204d; }
        .btn-edit:hover { background-color: #eab60c; }
        
        .btn-delete { background-color: #ff4d4d; color: white; }
        .btn-delete:hover { background-color: #cc0000; }

        /* MODAL STYLE (POPUP) */
        .modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        .modal-content {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            width: 90%;
            max-width: 500px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        }
        .modal-content h2 { color: #00204d; margin-top: 0; border-bottom: 3px solid #f9c80e; display: inline-block; padding-bottom: 5px; }
        .modal-form-group { margin-bottom: 1rem; }
        .modal-form-group label { display: block; margin-bottom: 0.5rem; font-weight: bold; color: #555; }
        .modal-form-group input, .modal-form-group textarea {
            width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 5px; font-family: inherit;
        }
        .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 1.5rem; }
        .btn-cancel { background: #ccc; color: #333; }
        .btn-save { background: #00204d; color: white; }
        
      `}</style>

      <div className="data-user-page">
        <Navbar />

        {/* HEADER HALAMAN */}
        <div className="page-header">
            <div className="header-title">
                <h1>DATA PENDAFTAR OSIS</h1>
                <p>Kelola data siswa yang telah mendaftar</p>
            </div>
            <img src={logo} alt="Logo" style={{height: '50px'}}/>
        </div>

        {/* TABEL DATA */}
        <div className="table-container">
            {loading ? (
                <h3 style={{textAlign:'center'}}>Memuat data...</h3>
            ) : (
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th>Nama Lengkap</th>
                            <th>Kelas</th>
                            <th>No HP</th>
                            <th>Visi Misi</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dataPendaftar.length > 0 ? (
                            dataPendaftar.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.namaLengkap}</td>
                                    <td>
                                        <span style={{
                                            background:'#eef', color:'#00204d', 
                                            padding:'3px 10px', borderRadius:'15px', fontWeight:'bold', fontSize:'0.85rem'
                                        }}>
                                            {user.kelas}
                                        </span>
                                    </td>
                                    <td>{user.noHp}</td>
                                    <td style={{maxWidth:'300px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>
                                        {user.visiMisi}
                                    </td>
                                    <td>
                                        <button className="action-btn btn-edit" onClick={() => handleEditClick(user)}>EDIT</button>
                                        <button className="action-btn btn-delete" onClick={() => handleDelete(user._id)}>HAPUS</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{textAlign:'center', padding:'2rem'}}>Belum ada data pendaftar.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </div>
      </div>

      {/* --- MODAL EDIT (HANYA MUNCUL JIKA isEditing === true) --- */}
      {isEditing && (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Edit Data Siswa</h2>
                <form onSubmit={handleUpdateSubmit}>
                    
                    <div className="modal-form-group">
                        <label>Nama Lengkap</label>
                        <input 
                            type="text" name="namaLengkap" 
                            value={currentData.namaLengkap} 
                            onChange={handleEditChange} 
                        />
                    </div>
                    
                    <div className="modal-form-group">
                        <label>Kelas</label>
                        <input 
                            type="text" name="kelas" 
                            value={currentData.kelas} 
                            onChange={handleEditChange} 
                        />
                    </div>
                    
                    <div className="modal-form-group">
                        <label>No HP</label>
                        <input 
                            type="text" name="noHp" 
                            value={currentData.noHp} 
                            onChange={handleEditChange} 
                        />
                    </div>

                    <div className="modal-form-group">
                        <label>Visi Misi</label>
                        <textarea 
                            rows="4" name="visiMisi"
                            value={currentData.visiMisi} 
                            onChange={handleEditChange} 
                        ></textarea>
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="action-btn btn-cancel" onClick={() => setIsEditing(false)}>Batal</button>
                        <button type="submit" className="action-btn btn-save">Simpan Perubahan</button>
                    </div>
                </form>
            </div>
        </div>
      )}

    </>
  );
};

export default DataUserPage;