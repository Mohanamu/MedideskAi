import { Router } from 'express';
import { db } from '../db';
import { patientsTable } from '../db/schema';
import { eq } from 'drizzle-orm';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const patients = await db.select().from(patientsTable);
    res.json({ patients });
  } catch (error) {
    console.error('Error fetching patients data:', error);
    res.status(500).json({ error: 'Failed to fetch patients data' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, dob, contact, medicalHistorySummary, triagePriority = 'medium', status = 'waiting' } = req.body;
    
    if (!firstName || !lastName) {
      return res.status(400).json({ error: 'First name and last name are required' });
    }

    const [newPatient] = await db.insert(patientsTable).values({
      firstName,
      lastName,
      dob,
      contact,
      medicalHistorySummary,
      triagePriority,
      status
    }).returning();

    res.status(201).json({ patient: newPatient });
  } catch (error) {
    console.error('Error creating patient:', error);
    res.status(500).json({ error: 'Failed to create patient' });
  }
});

router.delete('/clear', async (req, res) => {
  try {
    await db.delete(patientsTable);
    res.json({ message: 'Cleared mock patients' });
  } catch (error) {
    console.error('Error clearing patients:', error);
    res.status(500).json({ error: 'Failed' });
  }
});

export default router;
