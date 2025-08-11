const { Op, fn, col } = require('sequelize');
const Store = require('../models/store');
const Rating = require('../models/rating');

async function listStores(req, res) {
  try {
    const { page = 1, limit = 20, q, address, sort = 'name:asc' } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (q) where.name = { [Op.like]: `%${q}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const [field, dir] = sort.split(':');

    const stores = await Store.findAll({
      where,
      attributes: {
        include: [[fn('COALESCE', fn('AVG', col('ratings.rating')), 0), 'avg_rating']]
      },
      include: [{ model: Rating, attributes: [] }],
      group: ['Store.id'],
      order: [[field, dir.toUpperCase()]],
      limit: +limit,
      offset: +offset,
      subQuery: false
    });

    let myRatings = {};
    if (req.user) {
      const userRatings = await Rating.findAll({ where: { user_id: req.user.id } });
      userRatings.forEach(r => { myRatings[r.store_id] = r.rating; });
    }

    const data = stores.map(s => ({ id: s.id, name: s.name, address: s.address, avg_rating: parseFloat(s.get('avg_rating')||0).toFixed(2), my_rating: myRatings[s.id] || null }));
    return res.json({ data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function submitRating(req, res) {
  try {
    const storeId = +req.params.id;
    const userId = req.user.id;
    const { rating, comment } = req.body;
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating 1-5' });

    const existing = await Rating.findOne({ where: { user_id: userId, store_id: storeId } });
    if (existing) {
      existing.rating = rating;
      existing.comment = comment;
      await existing.save();
      return res.json({ message: 'Rating updated' });
    }
    await Rating.create({ user_id: userId, store_id: storeId, rating, comment });
    return res.status(201).json({ message: 'Rating submitted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { listStores, submitRating };
