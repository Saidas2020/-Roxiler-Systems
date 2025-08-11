const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const User = require('./user');

const Store = sequelize.define('Store', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  email: { type: DataTypes.STRING(255) },
  address: { type: DataTypes.STRING(400) },
  owner_id: { type: DataTypes.INTEGER, allowNull: true }
}, { tableName: 'stores', underscored: true });

Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });
module.exports = Store;
