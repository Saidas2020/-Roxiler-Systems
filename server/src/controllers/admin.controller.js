const { Op, fn, col } = require('sequelize');
const User = require('../models/user');
const Store = require('../models/store');
const Rating = require('../models/rating');
const bcrypt = require('bcrypt');

async function dashboard(req, res) {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    return res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function listUsers(req, res) {
  try {
    const { q, role, page = 1, limit = 20, sort = 'name:asc' } = req.query;
    const where = {};
    if (q) where[Op.or] = [{ name: { [Op.like]: `%${q}%` } }, { email: { [Op.like]: `%${q}%` } }, { address: { [Op.like]: `%${q}%` } }];
    if (role) where.role = role;
    const offset = (page - 1) * limit;
    const [field, dir] = sort.split(':');
    const users = await User.findAll({ where, limit: +limit, offset: +offset, order: [[field, dir.toUpperCase()]] });
    return res.json({ data: users });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function createUser(req, res) {
  try {
    const { name, email, password, address, role } = req.body;
    const hash = await bcrypt.hash(password, 12);
    const u = await User.create({ name, email, password_hash: hash, address, role });
    return res.status(201).json({ id: u.id, email: u.email });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function listStores(req, res) {
  try {
    const stores = await Store.findAll({
      attributes: {
        include: [[fn('COALESCE', fn('AVG', col('ratings.rating')), 0), 'avg_rating']]
      },
      include: [{ model: Rating, attributes: [] }],
      group: ['Store.id']
    });
    return res.json({ data: stores });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { dashboard, listUsers, createUser, listStores };
