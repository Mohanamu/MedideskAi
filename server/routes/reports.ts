import { Router } from 'express';
import { db } from '../db';
import { interactionsTable } from '../db/schema';
import { eq } from 'drizzle-orm';

const router = Router();

// GET all reports, or filter by agentId category
router.get('/', async (req, res) => {
  try {
    const { agentId } = req.query;
    let query = db.select().from(interactionsTable);
    
    // Add simple filtering if agentId query param is provided
    if (agentId) {
      query = query.where(eq(interactionsTable.agentId, agentId as string)) as any;
    }

    const reports = await query;
    res.json({ reports });
  } catch (error) {
    console.error('Error fetching reports data:', error);
    res.status(500).json({ error: 'Failed to fetch reports data' });
  }
});

// POST a new report when an agent call finishes
router.post('/', async (req, res) => {
  try {
    const { agentId, transcript, summary } = req.body;
    
    if (!agentId) {
      return res.status(400).json({ error: 'agentId is required' });
    }

    const [newReport] = await db.insert(interactionsTable).values({
      agentId,
      transcript,
      summary
    }).returning();

    res.status(201).json({ report: newReport });
  } catch (error) {
    console.error('Error creating report:', error);
    res.status(500).json({ error: 'Failed to create report' });
  }
});

export default router;
