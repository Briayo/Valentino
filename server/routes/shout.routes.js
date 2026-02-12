import express from 'express';
const router = express.Router();
import { postShout, getMural, generateCoupons } from '../controllers/shout.controller.js';

router.get('/', getMural);
router.post('/', postShout);
router.post('/gen-codes', generateCoupons);

export default router;