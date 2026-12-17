const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../modules/users/User');

dotenv.config();
if (!process.env.DEMO_PASSWORD || process.env.DEMO_PASSWORD.length < 12) throw new Error('Set DEMO_PASSWORD to at least 12 characters before seeding');

/** Demo customer used to verify the MongoDB connection (Indian demo persona). */
const DEMO_USER = {
  name: 'Priya Sharma',
  email: 'priya.sharma@mail.co.in',
  phone: '+91 98765 43210',
  password: process.env.DEMO_PASSWORD,
  role: 'customer',
  isVerified: true,
};

/**
 * Idempotently create/update the demo user.
 * Re-running this script updates the same record instead of duplicating it.
 */
async function seedDemoUser() {
  await connectDB();

  const existing = await User.findOne({ email: DEMO_USER.email });
  let user;
  let action;

  if (existing) {
    existing.name = DEMO_USER.name;
    existing.phone = DEMO_USER.phone;
    existing.role = DEMO_USER.role;
    existing.isVerified = DEMO_USER.isVerified;
    existing.password = DEMO_USER.password; // pre-save hook re-hashes it
    user = await existing.save();
    action = 'updated';
  } else {
    user = await User.create(DEMO_USER);
    action = 'created';
  }

  const count = await User.countDocuments({ email: DEMO_USER.email });

  console.log(`\nDemo user ${action}:`);
  console.log(`  _id:    ${user._id}`);
  console.log(`  Name:   ${user.name}`);
  console.log(`  Email:  ${user.email}`);
  console.log(`  Phone:  ${user.phone}`);
  console.log(`  Role:   ${user.role}`);
  console.log(`  Records with this email: ${count}`);

  await User.db.close();
}

seedDemoUser().catch(async (error) => {
  console.error('Failed to seed demo user:', error.message);
  await User.db.close().catch(() => {});
  process.exit(1);
});
