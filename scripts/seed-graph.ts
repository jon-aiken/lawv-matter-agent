import { readFile } from 'node:fs/promises';
import { connectDatabase } from '../src/data/database';

const db = await connectDatabase();
try {
  const path = new URL('../learning/knowledge-graph.surql', import.meta.url);
  const statements = await readFile(path, 'utf8');
  await db.query(statements);
  console.log('Your learning graph has been loaded. Check the records and edges in SurrealDB Studio.');
} finally { await db.close(); }
