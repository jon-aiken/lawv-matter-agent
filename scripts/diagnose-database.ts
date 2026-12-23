import 'dotenv/config';
import { Surreal } from 'surrealdb';

const db = new Surreal();
const timer = setTimeout(() => {
  console.error('The operation above did not finish within 15 seconds. Check the endpoint and that the database is running and reachable.');
  process.exit(1);
}, 15_000);
try {
  console.log('1. Connecting to the configured database...');
  await db.connect(process.env.SURREAL_URL || 'ws://127.0.0.1:8000/rpc');
  console.log('2. Signing in...');
  const credentials = { username: process.env.SURREAL_USER || 'root', password: process.env.SURREAL_PASSWORD || 'root' };
  const scope = process.env.SURREAL_AUTH_SCOPE || 'root';
  if (scope === 'database') {
    await db.signin({ ...credentials, namespace: process.env.SURREAL_NAMESPACE || 'lawv', database: process.env.SURREAL_DATABASE || 'christmas_build' });
  } else if (scope === 'root') {
    await db.signin(credentials);
  } else {
    throw new Error('SURREAL_AUTH_SCOPE must be root or database.');
  }
  console.log('3. Selecting the namespace and database...');
  await db.use({ namespace: process.env.SURREAL_NAMESPACE || 'lawv', database: process.env.SURREAL_DATABASE || 'christmas_build' });
  console.log('4. Reading the fictional matter...');
  const [records] = await db.query<[Array<{ title: string }>]>('SELECT * FROM matter;');
  console.log(`5. Query returned ${records.length} record(s).`);
  for (const record of records) console.log(`   Matter: ${record.title}`);
  console.log('6. Closing the connection...');
  await db.close();
  console.log('7. Finished.');
} catch (error) {
  console.error('Database diagnostic failed:', error);
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
}
