const express = require('express');
const db = require('../db');
const { verifyToken, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/my-store/ratings', verifyToken, requireRole('OWNER'), async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT u.name, u.email, r.rating
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       JOIN stores s ON r.store_id = s.id
       WHERE s.owner_id = ?`,
      [req.user.id]
    );

    const [[avg]] = await db.query(
      `SELECT AVG(rating) AS avg_rating
       FROM ratings r
       JOIN stores s ON r.store_id = s.id
       WHERE s.owner_id = ?`,
      [req.user.id]
    );

    res.json({ ratings: rows, avg_rating: avg.avg_rating });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;