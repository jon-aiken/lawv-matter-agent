import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { connectDatabase } from '../../data/database';

export const memoryTool = createTool({
  id: 'learning-memory',
  description: 'On explicit request, save or recall one fictional learner note. It is not matter evidence.',
  inputSchema: z.object({
    action: z.enum(['remember', 'recall']),
    note: z.string().max(500).optional(),
  }),
  execute: async ({ action, note }) => {
    const db = await connectDatabase();
    try {
      if (action === 'remember') {
        if (!note?.trim()) throw new Error('A non-empty note is required to remember.');
        const [saved] = await db.query('UPSERT learning_memory:focus SET note = $note, kind = "learner_note" RETURN AFTER;', { note: note.trim() });
        return { kind: 'learner_note', saved };
      }
      const [found] = await db.query('SELECT * FROM learning_memory:focus;');
      return { kind: 'learner_note', found };
    } finally { await db.close(); }
  },
});
