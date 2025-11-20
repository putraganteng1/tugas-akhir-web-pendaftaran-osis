const mongoose = require('mongoose');

const PendaftaranSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  namaLengkap: { type: String, required: true },
  kelas: { type: String, required: true },
  visiMisi: { type: String, required: true },
  noHp: { type: String, required: true },
  tanggalDaftar: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Pendaftaran', PendaftaranSchema);