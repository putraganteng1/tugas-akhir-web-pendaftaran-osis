const Pendaftaran = require('../models/Pendaftaran');

// @desc    Submit formulir pendaftaran (CREATE)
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
      user: req.user._id, // ID dari user yang login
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

// @desc    Ambil semua data pendaftar (READ)
// @route   GET /api/pendaftaran
exports.getPendaftar = async (req, res) => {
  try {
    // Mengambil semua data dari database
    const pendaftar = await Pendaftaran.find(); 
    res.json(pendaftar);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil data' });
  }
};

// @desc    Update data pendaftar berdasarkan ID (UPDATE)
// @route   PUT /api/pendaftaran/:id
exports.updatePendaftar = async (req, res) => {
  const { namaLengkap, kelas, noHp, visiMisi } = req.body;

  try {
    const pendaftar = await Pendaftaran.findById(req.params.id);

    if (pendaftar) {
      pendaftar.namaLengkap = namaLengkap || pendaftar.namaLengkap;
      pendaftar.kelas = kelas || pendaftar.kelas;
      pendaftar.noHp = noHp || pendaftar.noHp;
      pendaftar.visiMisi = visiMisi || pendaftar.visiMisi;

      const updatedPendaftar = await pendaftar.save();
      res.json(updatedPendaftar);
    } else {
      res.status(404).json({ message: 'Data tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Gagal update data' });
  }
};

// @desc    Hapus data pendaftar berdasarkan ID (DELETE)
// @route   DELETE /api/pendaftaran/:id
exports.deletePendaftar = async (req, res) => {
  try {
    const pendaftar = await Pendaftaran.findByIdAndDelete(req.params.id);

    if (pendaftar) {
      res.json({ message: 'Data berhasil dihapus' });
    } else {
      res.status(404).json({ message: 'Data tidak ditemukan' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal menghapus data' });
  }
};