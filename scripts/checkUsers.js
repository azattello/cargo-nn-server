const mongoose = require('mongoose');
const config = require('config');
const User = require('../models/User');

async function run() {
  try {
    const dbUrl = config.get('dbUrl');
    await mongoose.connect(dbUrl);
    const phones = [998901234567, 998901234568];
    const users = await User.find({ phone: { $in: phones } }).lean();
    console.log('Found users:', users.map(u => ({ phone: u.phone, role: u.role, name: u.name, surname: u.surname, id: u._id })));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
