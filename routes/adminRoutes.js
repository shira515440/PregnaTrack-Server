import express from 'express';
import { createTemplate, getTemplates, getAllDoctors, getAllPatients, getPatientsByDoctorId } from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// חסימה גורפת לכל הנתיבים - רק אדמין נכנס
router.use(protect);
router.use(authorize('admin'));

// רק אדמין יכול ליצור הגדרות חדשות
router.post('/templates', protect, authorize('admin'), createTemplate);

// כולם יכולים לצפות בהגדרות (או רק צוות, לפי הצורך)
router.get('/templates', getTemplates);
// ניהול וצפייה במשתמשים
router.get('/doctors', getAllDoctors);
router.get('/patients', getAllPatients);
router.get('/doctors/:doctorId/patients', getPatientsByDoctorId);

export default router;
