const mongoose = require('mongoose');
const config = require('config');
const User = require('../models/User');

async function run() {
  try {
    const dbUrl = config.get('dbUrl');
    await mongoose.connect(dbUrl, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to DB');

    const usersToCreate = [
      {
        phone: 998901234567,
        password: 'admin123',
        name: 'Admin',
        surname: 'Adminov',
        role: 'admin',
        selectedFilial: 'Head'
      },
      {
        phone: 998901234568,
        password: 'client123',
        name: 'Client',
        surname: 'Clientov',
        role: 'client',
        selectedFilial: 'Main'
      }
    ];

    for (const u of usersToCreate) {
      const existing = await User.findOne({ phone: u.phone });
      if (existing) {
        existing.password = u.password;
        existing.name = u.name;
        existing.surname = u.surname;
        existing.role = u.role;
        existing.selectedFilial = u.selectedFilial;
        await existing.save();
        console.log(`Updated user ${u.phone}`);
      } else {
        const userCount = await User.countDocuments();
        const personalId = userCount + 1;
        const created = new User({ ...u, personalId, createdAt: new Date() });
        await created.save();
        console.log(`Created user ${u.phone}`);
      }
    }

    console.log('Seed finished');
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
}

run();
