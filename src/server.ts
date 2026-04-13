import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
import authRoutes from './routes/authRoutes';
import applicationRoutes from './routes/applicationRoutes';
import aiRoutes from './routes/aiRoutes';
import jobRoutes from './routes/jobRoutes';
import paymentRoutes from './routes/paymentRoutes';

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/payments', paymentRoutes);

const PORT = process.env.PORT || 5000;

// Basic health check route
app.get('/', (req, res) => {
  res.send('KanbanHire API is running...');
});

// Start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running in isolated backend on port ${PORT}`);
  });
});
