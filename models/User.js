// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  idNumber: { type: String, unique: true, sparse: true }, // ת.ז למטופלת
  role: { type: String, enum: ['patient', 'doctor', 'admin'], default: 'patient' } // שינוי מ-staff ל-doctor
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);