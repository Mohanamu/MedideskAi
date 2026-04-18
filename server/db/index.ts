import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import dotenv from 'dotenv';

dotenv.config();

// Lazy DB connection — only created when first used, so missing DATABASE_URL
// gives a clear error in the response instead of crashing the function on startup.
let _db: ReturnType<typeof drizzle> | null = null;

export function getDb() {
  if (!_db) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error(
        'DATABASE_URL is not set. Please add it to your Vercel environment variables: ' +
        'Project → Settings → Environment Variables → DATABASE_URL = postgresql://...'
      );
    }
    const sql = neon(url);
    _db = drizzle(sql, { schema });
  }
  return _db;
}

// Keep the old `db` export for backward compat — routes that import `db` directly will still work
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop) {
    return (getDb() as any)[prop];
  }
});
