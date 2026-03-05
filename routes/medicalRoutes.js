import express from 'express';
import { getMyChecks, updateCheck, addCheck,getPatientChecksForStaff,  removeCheck} from '../controllers/medicalController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { bulkCreateTemplates } from '../controllers/adminController.js';


const router = express.Router();

// נתיב למטופלים לצפייה בבדיקות שלהם
router.get('/my-checks', protect, authorize('patient'), getMyChecks);

// נתיב לצוות רפואי להוספת בדיקה
router.post('/', protect, authorize('doctor', 'admin'), addCheck);

// נתיב לעדכון בדיקה קיימת
router.put('/:id', protect, authorize('doctor', 'admin'), updateCheck);

router.post('/templates/bulk', protect, authorize('admin'), bulkCreateTemplates);

// מאפשר לרופא לראות את כל הבדיקות של מטופלת מסוימת לפי ה-ID שלה
router.get('/patient/:patientId', protect, authorize('doctor', 'admin'), getPatientChecksForStaff);

// מאפשר לצוות רפואי/אדמין למחוק בדיקה במידת הצורך
router.delete('/:id', protect, authorize('doctor', 'admin'), removeCheck);

export default router;
