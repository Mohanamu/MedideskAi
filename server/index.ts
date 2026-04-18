import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import getAgentsRoutes from './routes/agents';
import getDashboardRoutes from './routes/dashboard';
import getAdminRoutes from './routes/admin';
import getPatientsRoutes from './routes/patients';
import getReportsRoutes from './routes/reports';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Main roots
app.use('/api/agents', getAgentsRoutes);
app.use('/api/dashboard', getDashboardRoutes);
app.use('/api/admin', getAdminRoutes);
app.use('/api/patients', getPatientsRoutes);
app.use('/api/reports', getReportsRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
