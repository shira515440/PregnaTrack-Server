import * as medicalService from '../services/medicalService.js';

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