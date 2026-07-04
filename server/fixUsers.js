import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const fixUsers = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const result = await mongoose.connection.db.collection('users').updateMany(
    { isVerified: false },
    { $set: { isVerified: true } }
  );
  console.log(`Updated ${result.modifiedCount} user(s) to verified status.`);
  process.exit(0);
};

fixUsers();
