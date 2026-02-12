import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  isUsed: { type: Boolean, default: false },
  usedAt: Date
});

export default mongoose.model('Coupon', couponSchema);