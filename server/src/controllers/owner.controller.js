const Rating = require('../models/rating');
const Store = require('../models/store');

async function ownerStores(req, res) {
  try {
    const ownerId = req.user.id;
    const stores = await Store.findAll({ where: { owner_id: ownerId } });
    return res.json({ data: stores });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function storeRatings(req, res) {
  try {
    const storeId = +req.params.id;
    const ratings = await Rating.findAll({ where: { store_id: storeId }, include: ['User'] });
    return res.json({ data: ratings });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function storeAverage(req, res) {
  try {
    const storeId = +req.params.id;
    const result = await Rating.findAll({ where: { store_id: storeId }, attributes: [[require('sequelize').fn('AVG', require('sequelize').col('rating')), 'avg']] });
    const avg = result[0] && result[0].get('avg') ? parseFloat(result[0].get('avg')).toFixed(2) : '0.00';
    return res.json({ average: avg });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { ownerStores, storeRatings, storeAverage };
