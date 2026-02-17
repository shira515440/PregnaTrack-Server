// services/doctorService.js
import { PatientProfile } from '../models/PatientProfile.js';
import { MedicalCheck } from '../models/MedicalCheck.js';

// שליפת כל הפרופילים שמשויכים לרופא ספציפי
export const getPatientsByDoctor = async (doctorId) => {
  return await PatientProfile.find({ assignedDoctor: doctorId })
    .populate('userId', 'name email idNumber'); // מושך גם פרטי משתמש בסיסיים
};

// עדכון בדיקה על ידי רופא (כולל רישום ה-ID שלו כמעדכן)
export const updateCheckStatusByDoctor = async (checkId, status, notes, doctorId) => {
  return await MedicalCheck.findByIdAndUpdate(
    checkId,
    { status, notes, staffId: doctorId },
    { new: true }
  );
};

// פונקציה לבדיקת קיום קוד רופא (שימושי לרישום)
import { DoctorProfile } from '../models/DoctorProfile.js';
export const findDoctorByCode = async (doctorCode) => {
  return await DoctorProfile.findOne({ doctorCode });
};