import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import rateLimit from 'express-rate-limit';

// Import routes
import docRoutes from './routes/doc.routes.js';
import shoutRoutes from './routes/shout.routes.js';

const app = express();
connectDB();

// -----------------------
// CORS Configuration
// -----------------------
app.use(cors({
  origin: [
    'https://drvalentino.onrender.com', // Your Live Frontend
    'http://localhost:5173',            // Local Vite Dev
    'http://localhost:3000'             // Local CRA Dev
  ],
  credentials: true
}));

app.use(express.json());

const diagnosisLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // Lowered to 1 minute for testing
    max: 5,                  // Allow 5 attempts per minute
    message: {
      error: "Slow down! Dr. Cupid needs a breather.",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

// Apply limiter only to the diagnosis submit route
app.use('/api/doc/submit', diagnosisLimiter);

// Bind routes
app.use('/api/doc', docRoutes);
app.use('/api/shout', shoutRoutes);

// Root route for health check (helps Render verify server is up)
app.get('/', (req, res) => {
  res.send('Dr. Valentino API is running... 💘');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Valentine Server on port ${PORT}`));