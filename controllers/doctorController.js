// controllers/doctorController.js
import * as patientService from '../services/patientService.js';
import * as medicalService from '../services/medicalService.js';
import * as doctorService from '../services/doctorService.js';

// שליפת רשימת המטופלות שמשויכות לרופא הספציפי (לפי הקוד שלו)
export const getMyPatients = async (req, res) => {
  try {
    const patients = await doctorService.getPatientsByDoctor(req.user.id);
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת המטופלות' });
  }
};

// עדכון סטטוס או תוצאה של בדיקה רפואית על ידי הרופא
export const updateCheckByDoctor = async (req, res) => {
  try {
    const { checkId } = req.params;
    const { status, notes } = req.body;
    const updated = await doctorService.updateCheckStatusByDoctor(
      checkId, status, notes, req.user.id
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'שגיאה בעדכון הבדיקה' });
  }
};

// מתן הפניה/הוספת בדיקה חדשה למטופלת
export const addReferenceCheck = async (req, res) => {
  try {
    const checkData = { 
      ...req.body, 
      staffId: req.user.id, // הרופא המפנה
      status: 'pending' 
    };
    const newCheck = await medicalService.createMedicalCheck(checkData);
    res.status(201).json(newCheck);
  } catch (err) {
    res.status(400).json({ message: 'שגיאה ביצירת הפניה לבדיקה' });
  }
};



