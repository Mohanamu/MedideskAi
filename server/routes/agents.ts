import { Router } from 'express';
// import { db } from '../db';
// import { interactionsTable } from '../db/schema';

const router = Router();

// Mock agents list
const agents = [
  { id: "scheduling", name: "Scheduling Agent", role: "Handles appointments and calendaring.", tasks: 12 },
  { id: "billing", name: "Billing Agent", role: "Generates estimates and processes payments.", tasks: 8 },
  { id: "insurance", name: "Insurance Agent", role: "Verifies eligibility and coverage.", tasks: 6 },
  { id: "communication", name: "Communication Agent", role: "Sends reminders and notifications.", tasks: 15 },
  { id: "emergency", name: "Emergency Agent", role: "Monitors and flags emergencies.", tasks: 1 },
];

router.get('/', (req, res) => {
  res.json({ agents });
});

import axios from 'axios';

router.post('/:id/call', async (req, res) => {
  const agent = agents.find(a => a.id === req.params.id);
  if (!agent) {
    return res.status(404).json({ error: 'Agent not found' });
  }

  try {
    // Generate a temporary web call token using the private API key
    // This allows the frontend to connect without exposing the private key
    const response = await axios.post(
      'https://api.vapi.ai/call/web',
      {
        assistant: {
          name: `Vitalis ${agent.id} Agent`,
          firstMessage: `Hello, I'm the ${agent.id} agent. How can I help you?`,
          model: {
            provider: "openai",
            model: "gpt-4o",
            messages: [
              {
                role: "system",
                content: `You are a helpful assistant for exactly this role: ${agent.id}. Please handle user requests efficiently and politely.`
              }
            ]
          },
          voice: {
            provider: "11labs",
            voiceId: "bIHbv24MWmeRgasZH58o" // default voice
          }
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.VAPI_PRIVATE_API_KEY}`,
          'Content-Type': 'application/json',
        }
      }
    );

    res.json(response.data); // This returns the webCallToken to the frontend
  } catch (error: any) {
    console.error('Error starting VAPI call', error?.response?.data || error.message);
    res.status(500).json({ error: 'Failed to start voice session' });
  }
});

export default router;
