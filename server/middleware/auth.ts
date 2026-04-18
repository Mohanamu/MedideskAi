import { Request, Response, NextFunction } from 'express';
// import admin from 'firebase-admin';

// Initialize firebase admin if needed, mocked for now unless service account is provided
// admin.initializeApp();

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split('Bearer ')[1];

  try {
    // For full production:
    // const decodedToken = await admin.auth().verifyIdToken(token);
    // req.user = decodedToken;
    
    // Mock user for now
    (req as any).user = { uid: "mock-user-id" };
    next();
  } catch (error) {
    console.error('Error verifying auth token', error);
    res.status(401).json({ error: 'Unauthorized' });
  }
};
