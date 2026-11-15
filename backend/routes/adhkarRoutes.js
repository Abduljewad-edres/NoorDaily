import express from 'express';
import { 
  getAdhkar, 
  getAdhkarById, 
  createAdhkar, 
  updateAdhkar, 
  deleteAdhkar 
} from '../controllers/adhkarController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getAdhkar)
  .post(protect, adminOnly, createAdhkar);

router.route('/:id')
  .get(getAdhkarById)
  .put(protect, adminOnly, updateAdhkar)
  .delete(protect, adminOnly, deleteAdhkar);

export default router;

