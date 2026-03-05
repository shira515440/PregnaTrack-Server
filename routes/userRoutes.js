import express from 'express';
import { getUsers, getPatients, updateProfile, removeUser } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// אדמין יכול לראות את כולם
router.get('/', protect, authorize('admin'), getUsers);

// רופא ואדמין יכולים לראות את רשימת המטופלות
router.get('/patients', protect, authorize('doctor', 'admin'), getPatients);

// כל משתמש מחובר יכול לעדכן את הפרופיל שלו
router.put('/me', protect, updateProfile);

// רק אדמין יכול למחוק משתמשים
router.delete('/:id', protect, authorize('admin'), removeUser);

export default router;
