import express from 'express';
import { syncData, getSyncStatus } from '../controllers/syncController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, syncData);
router.get('/status', protect, getSyncStatus);

export default router;

