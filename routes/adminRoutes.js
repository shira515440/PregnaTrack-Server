import express from 'express';
import { createTemplate, getTemplates } from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// רק אדמין יכול ליצור הגדרות חדשות
router.post('/templates', protect, authorize('admin'), createTemplate);

// כולם יכולים לצפות בהגדרות (או רק צוות, לפי הצורך)
router.get('/templates', getTemplates);

export default router;