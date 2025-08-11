// run with: npm run seed
const sequelize = require('./src/db');
const User = require('./src/models/user');
const Store = require('./src/models/store');
const Rating = require('./src/models/rating');

async function seed() {
  await sequelize.sync({ force: true });
  const bcrypt = require('bcrypt');
  const adminPwd = await bcrypt.hash('Admin@1234', 12);
  const admin = await User.create({ name: 'Administrator Account Name Here20', email: 'admin@local', password_hash: adminPwd, address: 'HQ', role: 'ADMIN' });

  const ownerPwd = await bcrypt.hash('Owner@1234', 12);
  const owner = await User.create({ name: 'Store Owner Name Here____20', email: 'owner@local', password_hash: ownerPwd, address: 'Owner Address', role: 'STORE_OWNER' });

  const userPwd = await bcrypt.hash('User@1234', 12);
  const user = await User.create({ name: 'A Real User Name ThatIs20Chars', email: 'user@local', password_hash: userPwd, address: 'User Address', role: 'USER' });

  const s1 = await Store.create({ name: 'Bakery Delight', email: 'b@local', address: 'MG Road, Pune', owner_id: owner.id });
  const s2 = await Store.create({ name: 'Tea Corner', email: 't@local', address: 'FC Road, Pune' });

  await Rating.create({ user_id: user.id, store_id: s1.id, rating: 5, comment: 'Lovely' });
  await Rating.create({ user_id: user.id, store_id: s2.id, rating: 4, comment: 'Nice' });

  await sequelize.query('ALTER TABLE ratings ADD UNIQUE INDEX ux_user_store (user_id, store_id);');

  console.log('Seed finished');
  process.exit(0);
}

seed();
