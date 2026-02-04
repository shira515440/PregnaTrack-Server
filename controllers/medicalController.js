import * as medicalService from '../services/medicalService.js';

export const getMyChecks = async (req, res) => {
  try {
    // מטופלת רואה רק את הבדיקות של עצמה (ID מגיע מה-JWT)
    const checks = await medicalService.getChecksByPatient(req.user.id);
    res.json(checks);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching checks' });
  }
};

export const updateCheck = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const updated = await medicalService.updateCheckStatus(id, status, notes);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Error updating check' });
  }
};

export const addCheck = async (req, res) => {
  try {
    // הוספת ה-staffId מתוך המשתמש המחובר שיוצר את הבדיקה
    const checkData = { ...req.body, staffId: req.user.id };
    const newCheck = await medicalService.createMedicalCheck(checkData);
    res.status(201).json(newCheck);
  } catch (err) {
    res.status(400).json({ message: 'Error creating check' });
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

// שליפת בדיקות של מטופלת מסוימת (עבור הרופא)
export const getPatientChecksForStaff = async (req, res) => {
  try {
    const { patientId } = req.params;
    const checks = await medicalService.getChecksByPatient(patientId);
    res.json(checks);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת בדיקות המטופלת' });
  }
};

// מחיקת בדיקה
export const removeCheck = async (req, res) => {
  try {
    await medicalService.deleteMedicalCheck(req.params.id);
    res.json({ message: 'הבדיקה נמחקה בהצלחה' });
  } catch (err) {
    res.status(400).json({ message: 'שגיאה במחיקת הבדיקה' });
  }
};