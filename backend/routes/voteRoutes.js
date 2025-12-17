const express = require('express');
const router = express.Router();
const { castVote } = require('../controllers/voteController');
const { protect } = require('../middleware/authMiddleware');

// User harus login (protect) untuk bisa vote
router.post('/', protect, castVote);

module.exports = router;