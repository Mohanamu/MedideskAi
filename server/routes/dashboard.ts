import { Router } from 'express';
import { db } from '../db';
import { activityLogsTable, metricsTable } from '../db/schema';
import { eq, desc } from 'drizzle-orm';

const router = Router();

// Static live agents status
const liveAgents = [
  { name: "Scheduling Agent", tasks: 12, status: "active", icon: "Calendar", color: "text-primary" },
  { name: "Billing Agent", tasks: 8, status: "active", icon: "ShieldCheck", color: "text-status-green" },
  { name: "Triage Agent", tasks: 3, status: "monitoring", icon: "AlertTriangle", color: "text-emergency" },
];

router.get('/', async (req, res) => {
  try {
    const activityLog = await db.select().from(activityLogsTable).orderBy(desc(activityLogsTable.createdAt));
    const metrics = await db.select().from(metricsTable).where(eq(metricsTable.type, 'dashboard'));

    res.json({
      activityLog,
      metrics,
      liveAgents
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

export default router;
