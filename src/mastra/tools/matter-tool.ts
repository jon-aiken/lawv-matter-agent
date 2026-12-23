import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { getMatter } from '../../data/database';

export const matterTool = createTool({
  id: 'read-fictional-matter',
  description: 'Retrieve the fictional matter, its documents and attributed assertions from SurrealDB.',
  inputSchema: z.object({}),
  execute: async () => getMatter(),
});
