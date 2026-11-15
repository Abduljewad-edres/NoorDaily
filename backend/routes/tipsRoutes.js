import express from 'express';
import { 
  getTips, 
  getTipById, 
  createTip, 
  updateTip, 
  deleteTip 
} from '../controllers/tipsController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getTips)
  .post(protect, adminOnly, createTip);

router.route('/:id')
  .get(getTipById)
  .put(protect, adminOnly, updateTip)
  .delete(protect, adminOnly, deleteTip);

export default router;

