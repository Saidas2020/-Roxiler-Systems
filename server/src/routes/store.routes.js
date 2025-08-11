const express = require('express');
const db = require('../db');
const { verifyToken, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', verifyToken, requireRole('USER', 'OWNER', 'ADMIN'), async (req, res) => {
  const search = `%${req.query.search || ''}%`;
  try {
    const [stores] = await db.query(
      `SELECT s.*, AVG(r.rating) AS avg_rating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.name LIKE ? OR s.address LIKE ?
       GROUP BY s.id`,
      [search, search]
    );
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:storeId/ratings', verifyToken, requireRole('USER'), async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  try {
    await db.query(
      'INSERT INTO ratings (store_id, user_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = VALUES(rating)',
      [storeId, req.user.id, rating]
    );
    res.json({ message: 'Rating saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;