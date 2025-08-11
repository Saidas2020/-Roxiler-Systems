const express = require('express');
const db = require('../db');
const { verifyToken, requireRole } = require('../middleware/auth');
const bcrypt = require('bcrypt');

const router = express.Router();

// Add new user
router.post('/users', verifyToken, requireRole('ADMIN'), async (req, res) => {
  const { name, email, address, password, role } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (name, email, password_hash, address, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
      [name, email, hashed, address, role]
    );
    res.json({ message: 'User added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add store & assign to owner
router.post('/stores', verifyToken, requireRole('ADMIN'), async (req, res) => {
  const { name, address, owner_id } = req.body;
  try {
    await db.query(
      'INSERT INTO stores (name, address, owner_id) VALUES (?, ?, ?)',
      [name, address, owner_id]
    );
    res.json({ message: 'Store added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Dashboard totals
router.get('/dashboard', verifyToken, requireRole('ADMIN'), async (req, res) => {
  try {
    const [[{ total_users }]] = await db.query('SELECT COUNT(*) AS total_users FROM users');
    const [[{ total_stores }]] = await db.query('SELECT COUNT(*) AS total_stores FROM stores');
    const [[{ total_ratings }]] = await db.query('SELECT COUNT(*) AS total_ratings FROM ratings');
    res.json({ total_users, total_stores, total_ratings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List all users (with optional search)
router.get('/users', verifyToken, requireRole('ADMIN'), async (req, res) => {
  const search = `%${req.query.search || ''}%`;
  try {
    const [rows] = await db.query(
      'SELECT id, name, email, role, address, created_at FROM users WHERE name LIKE ? OR email LIKE ?',
      [search, search]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List all stores (with optional search)
router.get('/stores', verifyToken, requireRole('ADMIN'), async (req, res) => {
  const search = `%${req.query.search || ''}%`;
  try {
    const [rows] = await db.query(
      `SELECT s.*, u.name AS owner_name
       FROM stores s
       LEFT JOIN users u ON s.owner_id = u.id
       WHERE s.name LIKE ? OR s.address LIKE ?`,
      [search, search]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user details + if owner, show average rating
router.get('/users/:id', verifyToken, requireRole('ADMIN'), async (req, res) => {
  try {
    const [[user]] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (!user) return res.status(404).json({ error: 'User not found' });

    let ownerRatings = null;
    if (user.role === 'OWNER') {
      const [[ratingData]] = await db.query(
        `SELECT AVG(rating) AS avg_rating
         FROM ratings r
         JOIN stores s ON r.store_id = s.id
         WHERE s.owner_id = ?`,
        [user.id]
      );
      ownerRatings = ratingData.avg_rating;
    }

    res.json({ ...user, avg_rating: ownerRatings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;