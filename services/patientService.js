import { PatientProfile } from '../models/PatientProfile.js';
import * as medicalService from './medicalService.js';

// יצירה או עדכון של פרופיל מטופלת
export const updateProfile = async (userId, data) => {
  return await PatientProfile.findOneAndUpdate(
    { userId },
    { ...data },
    { new: true, upsert: true }
  );
};

// הוספת הערה ליומן האישי
export const addPersonalNote = async (userId, content) => {
  return await PatientProfile.findOneAndUpdate(
    { userId },
    { $push: { personalNotes: { content } } },
    { new: true }
  );
};

// שליפת הפרופיל המלא
export const getProfile = async (userId) => {
  return await PatientProfile.findOne({ userId });
  //.populate('userId', 'name email');
};

export const setupPatientProfile = async (userId, startDate) => {
  // 1. יצירת/עדכון פרופיל המטופלת
  const profile = await PatientProfile.findOneAndUpdate(
    { userId },
    { startDate },
    { new: true, upsert: true }
  );

  // 2. קריאה לסרוויס הרפואי כדי לייצר את הבדיקות האוטומטיות
  const checks = await medicalService.initializePatientChecks(userId, startDate);

  return { profile, checksCount: checks.length };
};

// שליפת כל הפרופילים שמשויכים לרופא ספציפי
export const getProfilesByDoctor = async (doctorId) => {
  return await PatientProfile.find({ assignedDoctor: doctorId }).populate('userId', 'name email');
};

// עדכון סטטוס כללי (למשל על ידי רופא)
export const updatePatientStatus = async (userId, status) => {
  return await PatientProfile.findOneAndUpdate(
    { userId },
    { currentStatus: status },
    { new: true }
  );
};

// מחיקת פרופיל (למקרה של הסרת מטופלת מהמערכת)
export const deleteProfile = async (userId) => {
  return await PatientProfile.findOneAndDelete({ userId });
};