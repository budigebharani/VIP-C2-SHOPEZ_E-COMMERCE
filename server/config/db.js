import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline.bold);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`.red.bold);
    process.exit(1); // Force server termination on critical connection failure
  }
};

export default connectDB;
