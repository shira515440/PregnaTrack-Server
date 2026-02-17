// models/PatientProfile.js
import mongoose from 'mongoose';

const patientProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startDate: { type: Date, required: true }, // תאריך תחילת המעקב
  assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // שיוך לרופא
  currentStatus: { type: String, default: 'במעקב רגיל' },
  personalNotes: [{ 
    date: { type: Date, default: Date.now },
    content: { type: String }
  }]
}, { timestamps: true });

export const PatientProfile = mongoose.model('PatientProfile', patientProfileSchema);