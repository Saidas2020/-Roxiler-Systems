const app = require('./app');
const cfg = require('./config');
const sequelize = require('./db');

async function start() {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    await sequelize.sync({ alter: true });

    app.listen(cfg.port, () => console.log('Server listening on', cfg.port));
  } catch (err) {
    console.error('Failed to start', err);
    process.exit(1);
  }
}

start();
