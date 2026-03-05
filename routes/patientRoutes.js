import express from 'express';
// ייבוא של הפונקציות מהקונטרולר בלבד
import { getMyProfile, addNote, setupProfile} from '../controllers/patientController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// 1. צפייה בפרופיל (הסרתי את ה-:id כי ה-ID מגיע מהטוקן ב-req.user.id)
router.get('/me', protect, authorize('patient'), getMyProfile);

// 2. הוספת הערה
router.post('/note', protect, authorize('patient'), addNote);

// 3.
router.post('/setup', protect, authorize('patient'), setupProfile);

export default router;

