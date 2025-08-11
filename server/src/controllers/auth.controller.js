const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cfg = require('../config');
const User = require('../models/user');
const { validateName, validatePassword, validateEmail, validateAddress } = require('../utils/validators');

const SALT = 12;

async function signup(req, res) {
  try {
    const { name, email, password, address } = req.body;
    if (!validateName(name)) return res.status(400).json({ message: 'Name must be 20-60 chars' });
    if (!validateEmail(email)) return res.status(400).json({ message: 'Invalid email' });
    if (!validatePassword(password)) return res.status(400).json({ message: 'Password must be 8-16 chars, include uppercase and special char' });
    if (!validateAddress(address)) return res.status(400).json({ message: 'Address too long' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already in use' });

    const hash = await bcrypt.hash(password, SALT);
    const user = await User.create({ name, email, password_hash: hash, address, role: 'USER' });
    return res.status(201).json({ id: user.id, email: user.email });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role }, cfg.jwt.secret, { expiresIn: cfg.jwt.expiresIn });
    return res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { signup, login };
