import 'dotenv/config';
import { Surreal } from 'surrealdb';

export async function connectDatabase() {
  const db = new Surreal();
  await db.connect(process.env.SURREAL_URL || 'ws://127.0.0.1:8000/rpc');
  const namespace = process.env.SURREAL_NAMESPACE || 'lawv';
  const database = process.env.SURREAL_DATABASE || 'christmas_build';
  const username = process.env.SURREAL_USER || 'root';
  const password = process.env.SURREAL_PASSWORD || 'root';
  const scope = process.env.SURREAL_AUTH_SCOPE || 'root';
  if (scope === 'database') {
    // Cloud: a database-scoped user can access only the chosen database.
    await db.signin({ namespace, database, username, password });
  } else if (scope === 'root') {
    // Local: authenticate before selecting a fresh namespace and database.
    await db.signin({ username, password });
  } else {
    throw new Error('SURREAL_AUTH_SCOPE must be root or database.');
  }
  await db.use({ namespace, database });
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
