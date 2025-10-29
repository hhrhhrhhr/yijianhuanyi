import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '..', 'waitlist.db');
const db = new Database(DB_PATH);

// Enable WAL mode for better concurrent access
db.pragma('journal_mode = WAL');

export interface WaitlistEntry {
  id: number;
  email: string;
  created_at: string;
}

export interface WaitlistStats {
  total: number;
  last_signup: string | null;
}

export interface AddResult {
  success: boolean;
  position?: number;
  error?: string;
}

/**
 * Initialize the database with the waitlist table
 */
export function initDatabase(): void {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS waitlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.exec(createTableSQL);
  console.log('✅ Database initialized');
}

/**
 * Add an email to the waitlist
 */
export function addToWaitlist(email: string): AddResult {
  try {
    const insertStmt = db.prepare('INSERT INTO waitlist (email) VALUES (?)');
    insertStmt.run(email);

    // Get position
    const countStmt = db.prepare('SELECT COUNT(*) as count FROM waitlist');
    const result = countStmt.get() as { count: number };

    return {
      success: true,
      position: result.count
    };
  } catch (error: any) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return {
        success: false,
        error: 'This email is already on the waitlist'
      };
    }
    throw error;
  }
}

/**
 * Get waitlist statistics
 */
export function getWaitlistStats(): WaitlistStats {
  const countStmt = db.prepare('SELECT COUNT(*) as count FROM waitlist');
  const countResult = countStmt.get() as { count: number };

  const lastStmt = db.prepare('SELECT created_at FROM waitlist ORDER BY created_at DESC LIMIT 1');
  const lastResult = lastStmt.get() as { created_at: string } | undefined;

  return {
    total: countResult.count,
    last_signup: lastResult?.created_at || null
  };
}

/**
 * Export all waitlist emails
 */
export function exportWaitlist(): Array<{ email: string; created_at: string }> {
  const stmt = db.prepare('SELECT email, created_at FROM waitlist ORDER BY created_at ASC');
  return stmt.all() as Array<{ email: string; created_at: string }>;
}

/**
 * Close database connection (for cleanup)
 */
export function closeDatabase(): void {
  db.close();
}

