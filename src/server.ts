import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { initDatabase, addToWaitlist, getWaitlistStats, exportWaitlist } from './database';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// Initialize database
initDatabase();

// Email validation regex
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Routes

// Serve main page
app.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Add email to waitlist
app.post('/api/waitlist', (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const trimmedEmail = email.trim().toLowerCase();

    // Validate email format
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Add to database
    const result = addToWaitlist(trimmedEmail);

    if (result.success) {
      return res.status(200).json({
        message: `Successfully joined the waitlist! You are #${result.position} in line.`,
        position: result.position
      });
    } else {
      return res.status(409).json({ error: result.error });
    }
  } catch (error) {
    console.error('Error adding to waitlist:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Get waitlist statistics
app.get('/api/waitlist', (req: Request, res: Response) => {
  try {
    const stats = getWaitlistStats();
    return res.status(200).json(stats);
  } catch (error) {
    console.error('Error getting waitlist stats:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Export waitlist (add authentication in production!)
app.get('/api/waitlist/export', (req: Request, res: Response) => {
  try {
    const emails = exportWaitlist();
    return res.status(200).json({ emails });
  } catch (error) {
    console.error('Error exporting waitlist:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🎨 Atelier AI server is running!`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`🌐 Network: http://0.0.0.0:${PORT}`);
  console.log(`\n✨ Press Ctrl+C to stop the server\n`);
});

