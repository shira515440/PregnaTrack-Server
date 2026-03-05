import * as medicalService from '../services/medicalService.js';
import * as userService from '../services/userService.js';
import * as patientService from '../services/patientService.js';

export const createTemplate = async (req, res) => {
  try {
    const template = await medicalService.addCheckTemplate(req.body);
    res.status(201).json(template);
  } catch (err) {
    res.status(400).json({ message: 'שגיאה ביצירת הגדרת בדיקה' });
  }
};

export const getTemplates = async (req, res) => {
  try {
    const templates = await medicalService.getAllTemplates();
    res.json(templates);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת ההגדרות' });
  }
};

export const bulkCreateTemplates = async (req, res) => {
  try {
    const templates = await medicalService.bulkAddTemplates(req.body);
    res.status(201).json({ message: `${templates.length} בדיקות נוספו בהצלחה` });
  } catch (err) {
    res.status(400).json({ message: 'שגיאה בהוספת רשימת הבדיקות' });
  }
};

// --- פונקציות ניהול משתמשים חדשות לאדמין ---

// צפייה בכל הרופאים במערכת
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await userService.getUsersByRole('doctor');
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת רשימת רופאים' });
  }
};

// צפייה בכל המטופלות של רופא ספציפי (האדמין בוחר רופא)
export const getPatientsByDoctorId = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const patients = await patientService.getProfilesByDoctor(doctorId);
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת מטופלות עבור רופא זה' });
  }
};

// צפייה בכל המטופלות במערכת ללא קשר לרופא
export const getAllPatients = async (req, res) => {
  try {
    const patients = await userService.getUsersByRole('patient');
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת כלל המטופלות' });
  }
};
