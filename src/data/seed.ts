import { RecordId } from 'surrealdb';
import { connectDatabase } from './database';
import { matter } from './matter';

const db = await connectDatabase();
try {
  await db.upsert(new RecordId('matter', 'harbour')).content(matter);
  console.log('Fictional matter saved. Running this again resets this record to the original sample.');
} finally { await db.close(); }
