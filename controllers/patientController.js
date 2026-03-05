import * as patientService from '../services/patientService.js';

export const getMyProfile = async (req, res) => {
  try {
    const profile = await patientService.getProfile(req.user.id);
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת הפרופיל' });
  }
};

export const addNote = async (req, res) => {
  try {
    const { content } = req.body;
    const updatedProfile = await patientService.addPersonalNote(req.user.id, content);
    res.json(updatedProfile);
  } catch (err) {
    res.status(400).json({ message: 'שגיאה בהוספת הערה' });
  }
};

export const setupProfile = async (req, res) => {
  try {
    const { startDate, doctorCode } = req.body;

    if (!startDate) {
      return res.status(400).json({ message: 'יש לספק תאריך תחילת מעקב' });
    }
    if (!doctorCode) {
      return res.status(400).json({ message: 'יש לספק קוד רופא' });
    }

    // הפעלת השירות
    const result = await patientService.setupPatientProfile(req.user.id, startDate, doctorCode);
    res.status(201).json({
      message: 'פרופיל הוקם בהצלחה ותוכנית בדיקות נוצרה',
      data: result
    });
  } catch (err) {
    console.error('Setup error:', err.message);
    res.status(500).json({ message: 'שגיאה בהקמת הפרופיל', error: err.message });
  }
};


// לשימוש הרופא: לראות את כל המטופלות שלו
export const getDoctorPatients = async (req, res) => {
  try {
    const profiles = await patientService.getProfilesByDoctor(req.user.id);
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת מטופלות הרופא' });
  }
};

// לשימוש הרופא: עדכון סטטוס למטופלת
export const updateStatusByStaff = async (req, res) => {
  try {
    const { userId, status } = req.body;
    const updated = await patientService.updatePatientStatus(userId, status);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'שגיאה בעדכון הסטטוס' });
  }
};
