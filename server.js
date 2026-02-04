import 'dotenv/config';
import express from 'express';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import medicalRoutes from './routes/medicalRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import {seedDatabase} from './services/medicalService.js'

const app = express();

// Connect Database
connectDB();
/*.then(() => {
  seedDatabase(); // ירוץ פעם אחת כשהשרת עולה
});*/

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/medical', medicalRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/admin', adminRoutes);



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));