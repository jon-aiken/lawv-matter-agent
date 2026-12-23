import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { connectDatabase } from '../../data/database';

export const graphTool = createTool({
  id: 'read-matter-graph',
  description: 'Read the learning graph: people, assertions, source documents and their relationships.',
  inputSchema: z.object({}),
  execute: async () => {
    const db = await connectDatabase();
    try {
      const [people, assertions, documents, makes, recordedIn] = await db.query(
        'SELECT * FROM person; SELECT * FROM assertion; SELECT * FROM document; SELECT * FROM makes; SELECT * FROM recorded_in;'
      );
      return { people, assertions, documents, makes, recordedIn };
    } finally { await db.close(); }
  },
});
