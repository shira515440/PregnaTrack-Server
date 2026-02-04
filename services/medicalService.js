import { MedicalCheck } from '../models/MedicalCheck.js';
import { CheckTemplate } from '../models/CheckTemplate.js';
import { User } from '../models/User.js'; 
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

// --- לוגיקה עבור המטופלת ---

// שליפת כל הבדיקות של מטופלת ספציפית
export const getChecksByPatient = async (patientId) => {
  return await MedicalCheck.find({ patientId }).sort({ scheduledDate: 1 });
};

// פונקציה לאתחול בדיקות אוטומטי למטופלת חדשה על בסיס הטמפלטים ב-DB
export const initializePatientChecks = async (patientId, startDate) => {
  const start = new Date(startDate);
  const templates = await CheckTemplate.find();
  
  if (!templates || templates.length === 0) return [];

  const checksToCreate = templates.map(template => {
    const scheduledDate = new Date(start);
    const offset = template.weeksOffset || 0;
    scheduledDate.setDate(start.getDate() + (offset * 7));
    
    return {
      patientId,
      type: template.type,
      name: template.name,
      scheduledDate,
      status: 'pending',
      notes: template.description || ''
    };
  });

  return await MedicalCheck.insertMany(checksToCreate);
};

// --- לוגיקה עבור הצוות הרפואי והאדמין ---

// יצירת בדיקה בודדת ידנית (למשל בדיקה חריגה שהרופא מוסיף)
export const createMedicalCheck = async (checkData) => {
  const newCheck = new MedicalCheck(checkData);
  return await newCheck.save();
};

// עדכון סטטוס או הערות של בדיקה קיימת
export const updateCheckStatus = async (checkId, status, notes) => {
  return await MedicalCheck.findByIdAndUpdate(
    checkId,
    { status, notes },
    { new: true }
  );
};

// --- לוגיקה עבור ניהול המערכת (Templates) ---

export const addCheckTemplate = async (templateData) => {
  const template = new CheckTemplate(templateData);
  return await template.save();
};

export const getAllTemplates = async () => {
  return await CheckTemplate.find();
};

export const deleteTemplate = async (templateId) => {
  return await CheckTemplate.findByIdAndDelete(templateId);
};

export const bulkAddTemplates = async (templatesArray) => {
  return await CheckTemplate.insertMany(templatesArray);
};

export const seedDatabase = async () => {
  try {
    // בדיקה אם כבר יש נתונים כדי לא לשכפל
    /*const count = await CheckTemplate.countDocuments();
    if (count > 0) return;*/

    // קריאת קובץ ה-JSON
    const dataPath = path.resolve('data', 'seedData.json');
    const { users, checkTemplates } = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

    // 1. הכנסת משתמשים (כולל הצפנת סיסמה)
    for (let userData of users) {
      const salt = await bcrypt.genSalt(10);
      userData.password = await bcrypt.hash('123456', salt); // סיסמת ברירת מחדל
      await User.create(userData);
    }

    // 2. הכנסת טמפלטים של בדיקות
    const templatesWithOffset = checkTemplates.map((t, index) => ({
      ...t,
      // אם אין Offset בקובץ, ניתן ערך ברירת מחדל לפי סדר (למשל כל שבועיים)
      weeksOffset: t.weeksOffset || (index + 1) * 2 
    }));
    
    await CheckTemplate.insertMany(templatesWithOffset);
    console.log('Database seeded with users and templates!');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
};

// מחיקת בדיקה (למקרה של טעות בהזנה)
export const deleteMedicalCheck = async (id) => {
  return await MedicalCheck.findByIdAndDelete(id);
};

// שליפת בדיקה בודדת לפי ID (שימושי לדף פרטי בדיקה בפרונט)
export const getCheckById = async (id) => {
  return await MedicalCheck.findById(id).populate('patientId', 'name email');
};