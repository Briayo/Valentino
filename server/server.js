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

// -----------------------
// Rate Limiter: 5 minutes per IP for /doc/submit
// -----------------------
const diagnosisLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 1, // only 1 request per IP
  message: {
    error: "Slow down! You can only get a new diagnosis once every 5 minutes.",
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