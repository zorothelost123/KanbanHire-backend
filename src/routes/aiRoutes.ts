import express from 'express';
import { parseController } from '../controllers/aiController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/parse-job', protect, parseController);

export default router;
