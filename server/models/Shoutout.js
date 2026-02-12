import mongoose from 'mongoose';

const shoutoutSchema = new mongoose.Schema({
  name: String,
  message: String,
  tier: { type: String, default: 'free' },
  expiresAt: { type: Date, index: { expires: 0 } }
});

export default mongoose.model('Shoutout', shoutoutSchema);