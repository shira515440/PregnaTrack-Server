import express from 'express';
// ייבוא של הפונקציות מהקונטרולר בלבד
import { getMyProfile, addNote, setupProfile, getDoctorPatients, updateStatusByStaff } from '../controllers/patientController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// 1. צפייה בפרופיל (הסרתי את ה-:id כי ה-ID מגיע מהטוקן ב-req.user.id)
router.get('/me', protect, authorize('patient'), getMyProfile);

// 2. הוספת הערה
router.post('/note', protect, authorize('patient'), addNote);

// 3. תיקון ה-Setup: פנייה לקונטרולר setupProfile ולא לסרוויס!
router.post('/setup', protect, authorize('patient'), setupProfile);


// --- נתיבי צוות רפואי (Staff) ---
// רופא מקבל את רשימת כל המטופלות שמשויכות אליו
router.get('/my-patients', protect, authorize('staff'), getDoctorPatients);

// רופא מעדכן סטטוס למטופלת מסוימת
router.put('/update-status', protect, authorize('staff', 'admin'), updateStatusByStaff);
export default router;