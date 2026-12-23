import { Mastra } from '@mastra/core/mastra';
import { matterAgent } from './agents/matter-agent';

export const mastra = new Mastra({ agents: { matterAgent } });
