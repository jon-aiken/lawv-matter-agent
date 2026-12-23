import 'dotenv/config';
import { Agent } from '@mastra/core/agent';
// Build step 3: import the matter tool and make it available to this agent.

export const matterAgent = new Agent({
  id: 'matter-agent',
  name: 'LAWV Matter Agent',
  model: process.env.MODEL_ID || 'openai/gpt-6.2-sol',
  // Build step 4: replace these starter instructions with your own evidence rules.
  instructions: 'You are a learning assistant. This agent is not built yet. Ask the learner to complete the LAWV guided build.',
  // Build step 3: add a tools property containing your matter tool.
});
