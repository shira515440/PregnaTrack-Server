// models/DoctorProfile.js (חדש!)
import mongoose from 'mongoose';

const doctorProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorCode: { type: String, required: true, unique: true } // הקוד שהמטופלת תזין
}, { timestamps: true });

export const DoctorProfile = mongoose.model('DoctorProfile', doctorProfileSchema);
