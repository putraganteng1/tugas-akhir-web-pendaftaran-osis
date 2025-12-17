const Vote = require('../models/Vote');

// @desc    Melakukan Voting
// @route   POST /api/vote
exports.castVote = async (req, res) => {
  const { kandidatNo } = req.body;

  try {
    // 1. Cek apakah user sudah pernah vote sebelumnya
    const existingVote = await Vote.findOne({ user: req.user._id });

    if (existingVote) {
      return res.status(400).json({ message: 'Anda sudah menggunakan hak pilih Anda!' });
    }

    // 2. Simpan vote baru
    const vote = await Vote.create({
      user: req.user._id,
      kandidatNo
    });

    res.status(201).json({ message: 'Vote berhasil direkam!', data: vote });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};