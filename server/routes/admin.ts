import { Router } from 'express';
import { db } from '../db';
import { metricsTable, insightsTable } from '../db/schema';
import { eq } from 'drizzle-orm';

const router = Router();

// Static structural flow data
const peakHours = [
  { hour: "7am", load: 15 }, { hour: "8am", load: 45 }, { hour: "9am", load: 78 },
  { hour: "10am", load: 95 }, { hour: "11am", load: 88 }, { hour: "12pm", load: 60 },
  { hour: "1pm", load: 72 }, { hour: "2pm", load: 85 }, { hour: "3pm", load: 70 },
  { hour: "4pm", load: 55 }, { hour: "5pm", load: 35 }, { hour: "6pm", load: 12 },
];

const flowStages = [
  { label: "Arrival", count: 156, percentage: 100 },
  { label: "Check-in", count: 152, percentage: 97 },
  { label: "Triage", count: 148, percentage: 95 },
  { label: "Consultation", count: 142, percentage: 91 },
  { label: "Checkout", count: 138, percentage: 88 },
  { label: "Follow-up", count: 134, percentage: 86 },
];

router.get('/', async (req, res) => {
  try {
    const metrics = await db.select().from(metricsTable).where(eq(metricsTable.type, 'admin'));
    const insights = await db.select().from(insightsTable);

    res.json({
      metrics,
      insights,
      peakHours,
      flowStages
    });
  } catch (error) {
    console.error('Error fetching admin data:', error);
    res.status(500).json({ error: 'Failed to fetch admin data' });
  }
});

export default router;
