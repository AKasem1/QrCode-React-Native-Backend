import express from 'express';
import { getCurrentQR, refreshQR } from './qr.controller.js';
import { protect } from '../../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/current', getCurrentQR);
router.post('/refresh', refreshQR);

export default router;
