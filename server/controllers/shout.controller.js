import Shoutout from '../models/Shoutout.js';
import Coupon from '../models/Coupon.js';

export const postShout = async (req, res) => {
  const { name, message, tier, code } = req.body;
  try {
    if (tier === 'premium') {
      const valid = await Coupon.findOne({ code, isUsed: false });
      if (!valid) return res.status(403).json({ message: "Invalid or used code." });
      
      valid.isUsed = true;
      valid.usedAt = new Date();
      await valid.save();
    }

    // Premium lasts 24h, Free lasts 30 mins
    const duration = tier === 'premium' ? 1440 : 30; 
    const expiresAt = new Date(Date.now() + duration * 60000);

    const shout = await Shoutout.create({ name, message, tier, expiresAt });
    res.json(shout);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMural = async (req, res) => {
  try {
    const shouts = await Shoutout.find().sort({ _id: -1 }).limit(20);
    res.json(shouts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const generateCoupons = async (req, res) => {
  const { secret } = req.body;
  // Check against the secret in your .env
  if (secret !== process.env.ADMIN_SECRET) return res.status(401).send("Unauthorized");

  try {
    const codes = Array.from({ length: 500 }).map(() => ({
      code: `VAL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    }));

    await Coupon.insertMany(codes);
    res.json({ msg: "500 Coupons generated", sample: codes[0].code });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};