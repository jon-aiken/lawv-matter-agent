# Your legal agent build checklist

Welcome. This checklist is your map through the project. Start at the top, follow the links for detailed instructions, and tick each item when you can see the stated result. You do not need to know how to code before you begin.

Expect to work over several sessions. Some steps involve unfamiliar tools and a little troubleshooting; that is part of learning to build. The starter is intentionally incomplete, so the agent will not answer matter questions correctly until you finish building it.

**How to use the boxes:** On GitHub, the boxes show the sequence but your ticks may not save unless you edit and commit the file in your own fork. Alternatively, open this file in your editor and change `[ ]` to `[x]`, print it, or keep your own notes. Your fork may be public, so don't put secrets or personal information into your checklist.

## 1. Understand the goal

- [ ] Read the [project introduction](../README.md). **Done when:** you can describe the goal: an agent that examines a fictional dispute, cites sources and keeps competing accounts distinct.
- [ ] Read [accounts, tools and costs](00-accounts-and-tools.md). **Done when:** you understand that Codex helps you build, Mastra runs the agent, and SurrealDB holds data.
- [ ] Check model API pricing and decide on a budget. **Done when:** you understand that running the agent may cost money separately from a ChatGPT subscription.
- [ ] Commit to using fictional information only. **Done when:** you know not to upload client files, personal data, API keys or passwords to GitHub or a chat.

## 2. Create your accounts

Follow [accounts, tools and costs](00-accounts-and-tools.md) for links and details. You can use existing accounts.

- [ ] Create or sign in to **GitHub**. **Done when:** you can see your own GitHub profile.
- [ ] Create or sign in to **SurrealDB**. **Done when:** you can open SurrealDB Studio. This account is needed for the cloud route.
- [ ] Create or sign in to **Mastra Platform**. **Done when:** you can open its dashboard. The account does not automatically deploy the agent.
- [ ] Create or sign in to the **OpenAI API platform**, check billing and model access, and create an API key. **Done when:** you have a key stored securely; do not put it in this checklist or send it to anyone.
- [ ] **Optional but recommended:** sign in to **Codex** with a ChatGPT account that has access. **Done when:** you can ask it a question. Codex can help you learn, but you can follow the guide without it.

## 3. Prepare your computer

Use [setup guide: prepare your computer](01-start-here.md#1-prepare-your-computer). You will use Terminal on macOS or PowerShell on Windows.

- [ ] Install **Node.js 22 or newer**, **Git**, **SurrealDB** and a code editor such as **Visual Studio Code**. **Done when:** the version commands in the guide return versions. If a command is not found, reopen the terminal and check the relevant installation guide.
- [ ] Identify your terminal and editor. **Done when:** you can open each one. A terminal is where you type commands; the editor is where you read and change project files.

## 4. Get your own project

Use [setup guide: get your own copy](01-start-here.md#2-get-your-own-copy). Follow each command in the guide separately.

- [ ] Fork the LAWV repository into your GitHub account. **Done when:** you can see your username above `lawv-matter-agent` on GitHub.
- [ ] Clone **your fork** to your computer and enter its folder. **Done when:** the terminal is in the project folder.
- [ ] Run `npm ci`. **Done when:** it finishes without an installation error.
- [ ] Open the project folder in your editor. If using Codex, select the same folder. **Done when:** you can see `README.md`, `src`, `docs` and `learning`.
- [ ] Create a local `.env` from `.env.example` and add your own API key. **Done when:** you have saved the file locally and selected a model available to your API account. Never upload or share this file.

## 5. Connect the database and open Studio

Choose **one** database route. The cloud route is recommended if you want to inspect your work in the SurrealDB dashboard. It is a newer walkthrough that has not yet been verified end to end; if you get stuck, the [local route](01-start-here.md#4-start-the-database) is available.

### Route A: SurrealDB Cloud

Follow [cloud guide: sections 1–3](06-cloud-and-studio.md#1-create-your-surrealdb-account-and-free-instance).

- [ ] Create a free cloud instance after checking its displayed price and limits. **Done when:** the instance is ready in SurrealDB Studio.
- [ ] Create a namespace and database, and a database-scoped user for this exercise. **Done when:** you can select the namespace and database in Studio and have securely saved the new database credentials.
- [ ] Put the instance endpoint, database username and password, namespace and database in your local `.env`, and set `SURREAL_AUTH_SCOPE=database`. **Done when:** the cloud guide's diagnostic can connect. Your dashboard login and database user are different credentials.
- [ ] Run `npm run seed`. **Done when:** it reports that the fictional matter was saved. In SurrealDB Studio, inspect the `matter` record.

### Route B: local database

Follow [setup guide: start the database](01-start-here.md#4-start-the-database).

- [ ] Start the local SurrealDB server in its **own terminal window**, and leave it running. **Done when:** the server reports it is ready.
- [ ] In a different terminal, run `npm run seed`. **Done when:** it reports that the fictional matter was saved. A local database started with `memory` is cleared when its server stops; after restarting it, seed again.

### Both routes

- [ ] Run `npm run check` and `npm test` from the project folder. **Done when:** both commands complete successfully.
- [ ] Run `npm run dev` and open the Studio address it prints, normally `http://localhost:4111`. **Done when:** your browser shows **LAWV Matter Agent**. Leave this terminal running. Mastra Studio is a browser interface, even though it runs locally; it is separate from your hosted Mastra Platform dashboard.
- [ ] Open [the fictional matter](03-the-matter.md). **Done when:** you can identify Maya, Alex and their different accounts. The starter agent is not finished yet.

## 6. Build your first agent

Follow the [guided agent build](02-build-and-challenge.md) in order. Make the edits in your own project folder.

- [ ] Write down what each party says and which information is missing. **Done when:** you can explain why a disputed statement is not automatically an established fact.
- [ ] Finish the matter retrieval tool. **Done when:** `npm run check` passes after your edit.
- [ ] Register the tool with your agent. **Done when:** `read-fictional-matter` appears in Mastra Studio and its Playground returns the fictional matter.
- [ ] Write your agent's instructions for attribution, sources, uncertainty and avoiding invented facts. **Done when:** Studio shows your instructions.
- [ ] Ask about the disputed delivery date and inspect the tool call and citations. **Done when:** the answer identifies both accounts and you have checked it against the source records.
- [ ] Work through the [agent testing checklist](04-test-the-agent.md). **Done when:** you have recorded at least one limitation or improvement and repeated a question. Model answers can vary; a citation is not proof by itself.

If you need help, compare your work with the separate [core reference solution](../reference/README.md). It is an example, and copying it replaces your edits to those files.

## 7. Model the legal domain

Follow [knowledge and memory: sections 1–6](07-knowledge-and-memory.md#1-vocabulary-decide-what-words-mean).

- [ ] **Vocabulary:** add and define concepts in `learning/vocabulary.csv`. **Done when:** another person can explain at least two concepts using your definitions.
- [ ] **Thesaurus:** add alternative labels and record important distinctions. **Done when:** you can explain why related terms are not always interchangeable.
- [ ] **Taxonomy:** identify a defensible broader/narrower relationship and correct any misleading hierarchy in the starter. **Done when:** your narrower concept really is a type of its broader concept.
- [ ] **Ontology:** extend `learning/ontology.md` with classes and directed relationships. **Done when:** you can explain `Person → makes → Assertion → recorded_in → Document` without treating an assertion as proven.
- [ ] **Domain tool:** build and register the tool that lets the agent read your vocabulary and ontology. **Done when:** it can use those files to explain a concept and you can inspect the tool call.
- [ ] **Metadata:** decide what identifies and describes a source. **Done when:** you can explain what a source's reference, date and type tell you—and what they don't prove.

## 8. Build and use a knowledge graph

Follow [knowledge and memory: graph sections](07-knowledge-and-memory.md#7-build-the-knowledge-graph-in-surrealdb).

- [ ] Add people, assertions, documents and directed edges to `learning/knowledge-graph.surql`. **Done when:** your two competing assertions have separate speakers and sources.
- [ ] Run `npm run seed:graph` and inspect the records and edges in SurrealDB Studio or with the guide's queries. **Done when:** you can trace Maya → A1 → D5 and Alex → A2 → D6.
- [ ] Build and register the graph tool. **Done when:** the agent can retrieve the graph and explain who makes A1 and where it is recorded. Check the tool output yourself.

## 9. Add memory

Follow [knowledge and memory: memory sections](07-knowledge-and-memory.md#9-give-the-agent-a-small-memory).

- [ ] Build and register the explicit memory tool. **Done when:** the agent can save and recall a fictional learning note from SurrealDB when asked.
- [ ] Inspect the `learning_memory:focus` record. **Done when:** you can explain why a learner's remembered note is not evidence about the matter. This single shared note is for a fictional, single-user exercise.
- [ ] Add Mastra conversation history using the SurrealDB storage adapter. **Done when:** you can follow up in the same thread and explain how the thread and resource relate to history. This step installs additional packages; its integration has not been verified against every configuration.
- [ ] Check persistence. **Done when:** you understand that restarting the local **database** started with `memory` clears its contents; keeping data across that restart requires a persistent database. Conversation history is not the same as verified matter evidence.

## 10. Review and save your work

- [ ] Review your data model, agent instructions, tool outputs and test notes. **Done when:** you can explain one design choice and one limitation.
- [ ] Run `npm run check` and `npm test` again. **Done when:** both pass; the tests do not guarantee the agent's answers are correct.
- [ ] Use the [GitHub save instructions](02-build-and-challenge.md#6-save-your-work-to-your-fork) to review, commit and push your work. Review each file first. To stage the learning files and package changes as well, run `git add src docs test learning scripts package.json package-lock.json` before committing. **Done when:** your changes appear in your fork and `.env` does not.
- [ ] Compare your approach with the [knowledge and memory reference](../reference/knowledge/README.md). **Done when:** you can identify a difference and explain why you made it.

## If you get stuck

1. Stop and identify the step and the last message you can see.
2. Check the troubleshooting section in the [setup guide](01-start-here.md#troubleshooting) or the relevant exercise.
3. Ask Codex to explain the **error message and the relevant file**, without sharing your `.env`, API key, password or personal data. Ask it to explain proposed changes before you apply them.
4. Compare your work with the appropriate reference. It is fine to use it and then go back to understand each part.

**Useful restart:** Start your chosen database if necessary, seed it only if you need to restore the sample, then start `npm run dev` and reopen the printed Studio URL. `npm run seed` resets the sample matter; `npm run seed:graph` updates the learning graph. Neither command is a general backup.
