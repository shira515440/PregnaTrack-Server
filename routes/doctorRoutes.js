// routes/doctorRoutes.js
import express from 'express';
import { getMyPatients, updateCheckByDoctor, addReferenceCheck } from '../controllers/doctorController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// כל הנתיבים כאן דורשים התחברות והרשאת 'doctor'
router.use(protect);
router.use(authorize('doctor'));

router.get('/my-patients', getMyPatients);
router.put('/update-check/:checkId', updateCheckByDoctor);
router.post('/add-reference', addReferenceCheck);

export default router;