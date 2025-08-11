const express = require('express');
const cors = require('cors');
const sequelize = require('./db');
const User = require('./models/user');
const Store = require('./models/store');
const Rating = require('./models/rating');

const authRoutes = require('./routes/auth.routes');
const adminRoutes = require('./routes/admin.routes');
const storeRoutes = require('./routes/store.routes');
const ownerRoutes = require('./routes/owner.routes');

const app = express();
app.use(cors());
app.use(express.json());

// allow optional auth for some routes: helper middleware
app.use((req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return next();
  const token = auth.split(' ')[1];
  const jwt = require('jsonwebtoken');
  const cfg = require('./config');
  try {
    const payload = jwt.verify(token, cfg.jwt.secret);
    req._payload = payload;
  } catch (err) {
    // ignore invalid token here
  }
  next();
});

async function initializeDatabase() {
  try {
    await sequelize.authenticate();
    await User.sync({ alter: true }); // This updates the table if needed
    console.log('Database connected and models synced');
  } catch (error) {
    console.error('Database connection failed:', error);
  }
}

initializeDatabase();

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/owner', ownerRoutes);

// health
app.get('/health', (req, res) => res.json({ ok: true }));

module.exports = app;
