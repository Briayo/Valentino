import express from 'express';
const router = express.Router();

// 🚨 MANDATORY: You must add the ".js" extension to local file paths
import { processDiagnosis, getStats } from '../controllers/doc.controller.js';

router.post('/submit', processDiagnosis);
router.get('/stats', getStats);

export default router; // Use export default instead of module.exports