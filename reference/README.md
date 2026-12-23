# Reference solution

This folder contains a complete example of the two files you build during the exercise. Try the [guided build](../docs/02-build-and-challenge.md) first; return here if you are stuck or want to compare your approach.

- `solution/matter-tool.ts` implements the read-only database tool.
- `solution/matter-agent.ts` registers that tool and provides example instructions.

These files are **copy-ready examples**, not a second running app. They use imports relative to their destinations in `src/mastra/`. To use one, copy its contents into the matching file in your own project; do not run it from this folder. They share the starter's database connection, data, `.env` and dependencies. Restart `npm run dev` after changes if Studio does not reload.

Using the solution replaces any work in the corresponding starter file. To preserve your work, commit it first. On macOS/Linux, from the project root:

```bash
cp reference/solution/matter-tool.ts src/mastra/tools/matter-tool.ts
cp reference/solution/matter-agent.ts src/mastra/agents/matter-agent.ts
```

On PowerShell:

```powershell
Copy-Item reference/solution/matter-tool.ts src/mastra/tools/matter-tool.ts
Copy-Item reference/solution/matter-agent.ts src/mastra/agents/matter-agent.ts
```

Then run `npm run check`, `npm test`, and follow the [manual agent checklist](../docs/04-test-the-agent.md). The database must be running and seeded; model calls need an API key and may cost money. These examples do not guarantee correct answers and are not legal advice.
