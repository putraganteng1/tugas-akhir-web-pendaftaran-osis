const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware'); // Pastikan path middleware benar

// Import controller yang baru kita buat
const { 
  submitPendaftaran, 
  getPendaftar, 
  updatePendaftar, 
  deletePendaftar 
} = require('../controllers/pendaftaranController');

// 1. Route untuk Submit (POST) dan Ambil Data (GET)
// URL: http://localhost:5000/api/pendaftaran
router.route('/')
  .post(protect, submitPendaftaran)
  .get(protect, getPendaftar);

// 2. Route untuk Update (PUT) dan Delete (DELETE) berdasarkan ID
// URL: http://localhost:5000/api/pendaftaran/:id
router.route('/:id')
  .put(protect, updatePendaftar)
  .delete(protect, deletePendaftar);

module.exports = router;