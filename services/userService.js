import { User } from '../models/User.js';

// שליפת כל המשתמשים (לשימוש אדמין)
export const getAllUsers = async () => {
  return await User.find().select('-password');
};

// שליפת משתמש לפי ID
export const getUserById = async (id) => {
  return await User.findById(id).select('-password');
};

// שליפת כל המשתמשים לפי תפקיד (למשל: למצוא את כל המטופלות)
export const getUsersByRole = async (role) => {
  return await User.find({ role }).select('-password');
};

// עדכון פרטי משתמש
export const updateUser = async (id, updateData) => {
  return await User.findByIdAndUpdate(id, updateData, { new: true }).select('-password');
};

// מחיקת משתמש
export const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};