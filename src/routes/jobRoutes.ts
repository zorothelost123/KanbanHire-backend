import express from 'express';
import { getJobDiscoveryFeed } from '../controllers/jobController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// Optional: you can remove protect if you want the discovery feed to be public
router.get('/discovery', protect, getJobDiscoveryFeed);

export default router;
