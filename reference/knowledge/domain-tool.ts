import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const domainTool = createTool({
  id: 'read-domain-model',
  description: 'Read the learner-maintained vocabulary and ontology notes for this fictional domain.',
  inputSchema: z.object({}),
  execute: async () => {
    const vocabulary = await readFile(resolve(process.cwd(), 'learning/vocabulary.csv'), 'utf8');
    const ontology = await readFile(resolve(process.cwd(), 'learning/ontology.md'), 'utf8');
    return { vocabulary, ontology, note: 'These are learning-model definitions, not matter evidence.' };
  },
});
