import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // TIP: Always ensure process.env.MONGO_URI is defined in your .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log("💘 MongoDB Connected (Atlas)");
  } catch (err) {
    console.error("DB Connection Error:", err.message);
    process.exit(1);
  }
};

export default connectDB; // Modern ES Module export