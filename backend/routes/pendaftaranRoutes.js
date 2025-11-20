const express = require('express');
const router = express.Router();
const { submitPendaftaran } = require('../controllers/pendaftaranController');
const { protect } = require('../middleware/authMiddleware');

// Route ini dilindungi, hanya user yang sudah login yang bisa akses
router.route('/').post(protect, submitPendaftaran);

module.exports = router;