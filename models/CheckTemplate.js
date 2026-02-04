import mongoose from 'mongoose';

const checkTemplateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // 'מעקב', 'שליש ראשון' וכו'
  weeksOffset: { type: Number, required: true }, // מתי הבדיקה אמורה להתבצע
  description: { type: String }
}, { timestamps: true });

export const CheckTemplate = mongoose.model('CheckTemplate', checkTemplateSchema);