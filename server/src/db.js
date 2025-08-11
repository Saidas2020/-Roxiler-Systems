const { Sequelize } = require('sequelize');
const cfg = require('./config');

const sequelize = new Sequelize(cfg.db.database, cfg.db.username, cfg.db.password, {
  host: cfg.db.host,
  port: cfg.db.port,
  dialect: 'mysql',
  logging: false,
  pool: { max: 10, min: 0, acquire: 30000, idle: 10000 }
});

module.exports = sequelize;
