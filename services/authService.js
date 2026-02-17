// services/authService.js
import { User } from '../models/User.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser = async (userData) => {
  const { name, email, password, role, doctorCode} = userData;
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  
  const user = new User({ name, email, password: hashedPassword, role, idNumber });
  // אם המשתמש הוא רופא, ניצור לו פרופיל עם הקוד שלו
  if (role === 'doctor' && doctorCode) {
    await DoctorProfile.create({ userId: user._id, doctorCode });
  }
  return await user.save();
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');
  
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid credentials');
  
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
  return { token, user: { id: user._id, name: user.name, role: user.role } };
};