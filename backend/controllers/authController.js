const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Fungsi untuk membuat token JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Daftar user baru
// @route   POST /api/auth/register
exports.registerUser = async (req, res) => {
  const { namaLengkap, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Email sudah terdaftar' });
    }
    const user = await User.create({ namaLengkap, email, password });
    res.status(201).json({
      _id: user._id,
      namaLengkap: user.namaLengkap,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @desc    Login user
// @route   POST /api/auth/login
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  // LOG 1: Cek apakah request masuk
  console.log(`[LOGIN ATTEMPT] Email: ${email}`);

  try {
    const user = await User.findOne({ email });

    // Cek apakah user-nya ada
    if (!user) {
      // LOG 2: User tidak ketemu
      console.log(`[LOGIN FAILED] User tidak ditemukan: ${email}`);
      return res.status(401).json({ message: 'Email atau password salah' });
    }

    // LOG 3: User ketemu
    console.log(`[LOGIN] User ditemukan: ${user.email}`);

    // Bandingkan password yang diketik user dengan yang ada di DB
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      // LOG 4: Password cocok
      console.log(`[LOGIN SUCCESS] Password cocok untuk: ${email}`);
      res.json({
        _id: user._id,
        namaLengkap: user.namaLengkap,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      // LOG 5: Password tidak cocok
      console.log(`[LOGIN FAILED] Password TIDAK cocok untuk: ${email}`);
      res.status(401).json({ message: 'Email atau password salah' });
    }

  } catch (error) {
    // LOG 6: Terjadi error server
    console.error('[LOGIN ERROR]', error);
    res.status(500).json({ message: 'Server Error' });
  }
};