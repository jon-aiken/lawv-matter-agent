# Build your first legal matter agent

### A LAWV AI learning project

Build an agent that examines a fictional dispute, retrieves the matter from a database and helps you explore competing accounts and their sources. The starter is deliberately incomplete: you will implement the retrieval tool, connect it to the agent and write its evidence-handling instructions. You will use **Mastra**, **SurrealDB**, TypeScript and GitHub while learning how legal knowledge becomes a working system.

**Who is this for?** Lawyers, paralegals, legal graduates and curious beginners. No prior programming experience required, but allow time to learn the basics and troubleshoot. The core project may take a few hours; the exercises are designed to be spread over several sessions.

**What you need:** a computer with a terminal, internet access, a GitHub account, Node.js 22 or newer, SurrealDB, and an OpenAI API key with access to a supported model. Model API calls may cost money: check your provider's prices and set a spending limit. ChatGPT subscription access does not necessarily include API credits. The model ID in `.env.example` is an example; use an available model if your account cannot access it.

**Fictional data only.** This learning project has no authentication or production security. Never enter client documents, personal data, privileged information or real matters. It does not give legal advice. The agent can make mistakes even when it cites a source: always check the source itself. Its instructions are not a security boundary.

## Start here

**New to building? Begin with the [ordered builder checklist](docs/00-builder-checklist.md).** It tells you what to do, in which order, and how to recognise each checkpoint. You can work through it across several sessions.

The detailed guides are:

1. [Set up your accounts and understand the tools](docs/00-accounts-and-tools.md).
2. [Follow the beginner’s setup and build guide](docs/01-start-here.md).
3. [Work through the engineering challenges](docs/02-build-and-challenge.md).
4. [Read the fictional matter](docs/03-the-matter.md).
5. [Use the testing checklist](docs/04-test-the-agent.md).
6. [Explore the architecture and next steps](docs/05-how-it-works.md).
7. [Connect SurrealDB Cloud and explore the visual tools](docs/06-cloud-and-studio.md).
8. [Build a vocabulary, ontology, knowledge graph and agent memory](docs/07-knowledge-and-memory.md).

**Want to see your matter in a dashboard?** Follow the [cloud and visual Studio guide](docs/06-cloud-and-studio.md). This new, not-yet-verified cloud path is designed to connect the agent to your SurrealDB Cloud instance and shows how to inspect the data. Mastra Studio runs in your browser locally; a Mastra account alone does not deploy the agent.

## Quick start for experienced developers

```bash
npm ci
cp .env.example .env
# Edit .env and add an API key and an available model ID.
# In a second terminal, start a local, temporary database:
surreal start --bind 127.0.0.1:8000 --user root --pass root memory
# Back in the project terminal:
npm run seed
npm run check
npm test
npm run dev
```

Open the local Mastra Studio URL displayed in the terminal. The agent is intentionally incomplete at first. Follow the [guided build](docs/02-build-and-challenge.md) to implement the tool and instructions before asking it about the matter. The database is in memory: after stopping and restarting it, run `npm run seed` again. Seeding resets the sample matter.

## Your first question

> The agreement does not specify a fixed date. Maya says 1 June was fixed; Alex says it was conditional. How should your system represent all three without quietly choosing one as the truth?

The starter provides the fictional data, database connection and an incomplete agent and tool. You build the missing behaviour in the [guided exercises](docs/02-build-and-challenge.md). A separate [reference solution](reference/README.md) is available if you need help or want to compare your work.
