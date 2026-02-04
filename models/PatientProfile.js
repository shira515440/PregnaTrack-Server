import mongoose from 'mongoose';

const patientProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startDate: { type: Date, required: true }, // תאריך תחילת המעקב
  personalNotes: [{ 
    date: { type: Date, default: Date.now },
    content: { type: String }
  }],
  currentStatus: { type: String, default: 'במעקב רגיל' },
  assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export const PatientProfile = mongoose.model('PatientProfile', patientProfileSchema);