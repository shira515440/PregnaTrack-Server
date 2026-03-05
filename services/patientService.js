import { PatientProfile } from '../models/PatientProfile.js';
import * as medicalService from './medicalService.js';
import * as doctorService from './doctorService.js'; // שימוש בסרוויס החדש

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

export const setupPatientProfile = async (userId, startDate, doctorCode) => {
  const doctorProf = await doctorService.findDoctorByCode(doctorCode);
  if (!doctorProf) throw new Error('קוד רופא לא נמצא במערכת');

  const profile = await PatientProfile.findOneAndUpdate(
    { userId },
    { startDate, assignedDoctor: doctorProf.userId },
    { new: true, upsert: true }
  );

  const checks = await medicalService.initializePatientChecks(userId, startDate);
  return { profile, checksCount: checks.length };
};

export const getProfilesByDoctor = async (doctorId) => {
  return await PatientProfile.find({ assignedDoctor: doctorId })
    .populate('userId', 'name email idNumber');
};

export const updatePatientStatus = async (userId, status) => {
  return await PatientProfile.findOneAndUpdate(
    { userId },
    { currentStatus: status },
    { new: true }
  );
};
