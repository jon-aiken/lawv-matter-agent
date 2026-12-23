import 'dotenv/config';
import { Surreal } from 'surrealdb';

export async function connectDatabase() {
  const db = new Surreal();
  await db.connect(process.env.SURREAL_URL || 'ws://127.0.0.1:8000/rpc');
  // Authenticate as the local root user before selecting a namespace and database.
  // SurrealDB can then create these when they do not yet exist.
  await db.signin({ username: process.env.SURREAL_USER || 'root', password: process.env.SURREAL_PASSWORD || 'root' });
  await db.use({ namespace: process.env.SURREAL_NAMESPACE || 'lawv', database: process.env.SURREAL_DATABASE || 'christmas_build' });
  return db;
}

export async function getMatter() {
  const db = await connectDatabase();
  try {
    const [records] = await db.query<[Array<Record<string, unknown>>]>('SELECT * FROM matter;');
    if (records.length !== 1) throw new Error('Expected one fictional matter. Run npm run seed first.');
    return records[0];
  } finally { await db.close(); }
}
