# Build and challenge your agent

The repository starts with a working reference implementation so you can get an early result. The exercises below ask you to modify it; compare your work with the existing code. Save a checkpoint in Git after each exercise. You can ask a coding assistant to explain code, but inspect what it changes and never share API keys.

## Working with Codex

If you chose to use Codex, open the project folder and try this first: **“Explain `src/mastra/agents/matter-agent.ts` line by line in plain English. Do not change anything.”** For a task, say: **“Help me add one fictional assertion in `src/data/matter.ts`. Explain your changes and how we can check them. Do not use real client data.”** Read the proposed changes, run the checks and decide whether to keep them. Never give Codex your API key or paste the contents of `.env`.

## 1. Inspect and change the agent

Open `src/mastra/agents/matter-agent.ts`. Find its name, instructions, model and tool. Change its name to something of your own. Add an instruction asking it to separate **what a document says** from **what a person asserts**. Restart the server if necessary.

**Check:** Ask what the signed agreement says about a fixed delivery date. Compare the answer with D1. What difference does your instruction make? Can you make the agent ignore it by asking a leading question?

## 2. Model a new assertion

Read `src/data/matter.ts`. Add a fictional document D7 and an attributed assertion A7 that refers to it. Choose a claim about whether the agreed milestone was completed. Give it a speaker, topic, source reference and disputed status. Keep the existing opposing accounts.

Run `npm run seed`, then `npm test`. Ask the agent about the new assertion and check it cites D7. **Think:** Does a document prove the assertion is true, or only that someone made it?

## 3. Change the tool

Open `src/mastra/tools/matter-tool.ts`. The tool gets the whole fictional matter. Add a clear sentence to its description telling the model that source references are included. Restart the server and ask the agent to identify the source of both accounts.

**Stretch:** Add another read-only tool that returns only the fictional documents. Register it in the agent. Avoid accepting arbitrary database queries from the model. Think about when the agent should use each tool, and how you will see which one was called.

## 4. Test uncertainty

Use [the checklist](04-test-the-agent.md). Write down one failure and change the prompt or data model to address it. Run the same question again. Did your change improve that test? Did it make another answer worse?

## 5. Save your work on GitHub

Run `git status` and confirm `.env` is absent. Review changes using `git diff`. Then:

```bash
git add README.md docs src test
git commit -m "Explore my first legal matter agent"
git push
```

If Git asks for your name or email, follow the setup instructions it displays. If push authentication fails, use GitHub's current Git authentication instructions. Never publish secrets or real client information.

## Further challenges

- Separate people, assertions and documents into database records and model relationships between them. How do you prevent a source from being attributed to the wrong assertion?
- Add a factual timeline that labels each event as documented, asserted or disputed.
- Create an evaluation set of questions with expected source references and run it after each change.
- Add persistent agent memory, then explain why chat memory is different from evidence in the matter.
- Build a user interface once you understand the agent and its data. What would a solicitor need to inspect before relying on an answer?
