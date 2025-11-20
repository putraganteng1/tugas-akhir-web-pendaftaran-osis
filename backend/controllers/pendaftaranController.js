const Pendaftaran = require('../models/Pendaftaran');

// @desc    Submit formulir pendaftaran
// @route   POST /api/pendaftaran
exports.submitPendaftaran = async (req, res) => {
  const { namaLengkap, kelas, visiMisi, noHp } = req.body;
  try {
    // Cek apakah user sudah pernah mendaftar
    const sudahDaftar = await Pendaftaran.findOne({ user: req.user._id });
    if (sudahDaftar) {
        return res.status(400).json({ message: 'Anda sudah pernah mendaftar' });
    }

    const pendaftaran = new Pendaftaran({
      user: req.user._id, // ID dari user yang login (didapat dari middleware)
      namaLengkap,
      kelas,
      visiMisi,
      noHp,
    });
    const createdPendaftaran = await pendaftaran.save();
    res.status(201).json(createdPendaftaran);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};