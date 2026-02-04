import * as userService from '../services/userService.js';

export const getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת משתמשים' });
  }
};

export const getPatients = async (req, res) => {
  try {
    // שליפת כל המשתמשים שהם מטופלות
    const patients = await userService.getUsersByRole('patient');
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: 'שגיאה בשליפת מטופלות' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    // משתמש מעדכן את עצמו (ה-ID מגיע מהטוקן)
    const updated = await userService.updateUser(req.user.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'שגיאה בעדכון הפרופיל' });
  }
};

export const removeUser = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ message: 'משתמש נמחק בהצלחה' });
  } catch (err) {
    res.status(400).json({ message: 'שגיאה במחיקת המשתמש' });
  }
};