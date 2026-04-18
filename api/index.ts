import type { VercelRequest, VercelResponse } from '@vercel/node';
import express from 'express';
import cors from 'cors';

// Helper: handle ESM/CJS interop — dynamic import may return { default: { default: router } }
function resolveDefault(mod: any) {
  const m = mod?.default ?? mod;
  return m?.default ?? m;
}

let app: express.Express;

try {
  app = express();

  app.use(cors({ origin: '*' }));
  app.use(express.json());

  // Dynamic imports with interop resolution
  const agentsRoutes = resolveDefault(await import('../server/routes/agents.js'));
  const dashboardRoutes = resolveDefault(await import('../server/routes/dashboard.js'));
  const adminRoutes = resolveDefault(await import('../server/routes/admin.js'));
  const patientsRoutes = resolveDefault(await import('../server/routes/patients.js'));
  const reportsRoutes = resolveDefault(await import('../server/routes/reports.js'));

  app.use('/api/agents', agentsRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/patients', patientsRoutes);
  app.use('/api/reports', reportsRoutes);

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      db: process.env.DATABASE_URL ? 'configured' : 'MISSING',
    });
  });
} catch (initError: any) {
  app = express();
  app.use((_req, res) => {
    res.status(500).json({
      error: 'Server initialization failed',
      message: initError?.message || String(initError),
      stack: initError?.stack,
    });
  });
}

export default app;
