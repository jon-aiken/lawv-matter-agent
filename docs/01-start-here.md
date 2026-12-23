# Start here: your first legal matter agent

If you have not yet set up your accounts, start with [accounts, tools and costs](00-accounts-and-tools.md). That guide explains Codex, GitHub, Mastra, SurrealDB and API billing.

## What you are making

A fictional software dispute is stored in SurrealDB. A Mastra agent has a tool that reads it. You ask questions in Mastra Studio and check its answers against the source records. You will change the project yourself in the [next guide](02-build-and-challenge.md).

Allow a few hours, or work in short sessions. You can pause after each checkpoint. You don't need to understand everything before you begin.

## 1. Prepare your computer

1. Create a [GitHub account](https://github.com/signup).
2. Install [Node.js](https://nodejs.org/) version 22 or newer and [Git](https://git-scm.com/downloads).
3. Install the [SurrealDB command-line program](https://surrealdb.com/install) and follow the instructions for your operating system.
4. Install a text editor, for example [Visual Studio Code](https://code.visualstudio.com/).
5. Open Terminal on macOS, or PowerShell on Windows. Enter these commands one at a time:

```text
node --version
npm --version
git --version
surreal version
```

Each should return a version. If a command is not found, restart the terminal after installation; if that fails, revisit the relevant installation instructions. The example uses a local SurrealDB server; your computer must permit programs to listen on localhost.

## 2. Get your own copy

On GitHub, open [the LAWV repository](https://github.com/jon-aiken/lawv-matter-agent) and select **Fork** to create your own copy. Accept the default name unless you have a reason to change it, then select **Create fork**. On your fork, select **Code**, choose **HTTPS**, copy its URL and replace `YOUR-FORK-URL` below with it. For example, a URL looks like `https://github.com/YOUR-USERNAME/lawv-matter-agent.git` (use your own username):

```bash
git clone YOUR-FORK-URL
cd lawv-matter-agent
npm ci
```

The `cd` command enters the downloaded folder. `npm ci` installs the exact dependency versions in the lockfile. Open the folder in your editor using **File → Open Folder**. If your fork has a different repository name, substitute that name in the `cd` command. If you use Codex, select this same folder as its working folder. Ask it to explain what it finds before making changes.

## 3. Configure the project

Copy `.env.example` to a new file named `.env` in the project folder. On macOS use `cp .env.example .env`; in PowerShell use `Copy-Item .env.example .env`. Open `.env` in your editor and replace `replace-me` with your OpenAI API key. Choose a model ID available to your API account if the default is unavailable.

Create an API key through [OpenAI's developer platform](https://platform.openai.com/) and check billing, usage limits and model access. Your key is private: don't paste it into a chat, screenshot or GitHub. The `.gitignore` file excludes `.env`; verify before every commit. Never change the sample root database password to a real password and never expose this local database publicly.

## Choose local or cloud

The steps below use a temporary local database and a browser-based Mastra Studio. If you want your fictional matter visible in your SurrealDB Cloud dashboard, complete steps 1–3 above, then follow the [cloud and visual Studio guide](06-cloud-and-studio.md) instead of starting the local database.

## 4. Start the database

Open a **second terminal window** and run:

```bash
surreal start --bind 127.0.0.1:8000 --user root --pass root memory
```

Leave that window open and running; do not type the next commands into it. This starts a temporary database on your own computer. If port 8000 is in use, stop the conflicting service or use a different port in both this command and `SURREAL_URL` in `.env`. The sample credentials are strictly for this isolated fictional exercise.

## 5. Load the matter and start the agent

Return to your first terminal, in the project folder. Enter each command below separately, and wait for it to finish before entering the next. The last command stays running:

```bash
npm run seed
npm run check
npm test
npm run dev
```

Open the local URL printed by Mastra. Select **LAWV Matter Agent**. Try:

> What is disputed about the delivery date? Cite the documents.

**Checkpoint:** The agent should distinguish Maya's and Alex's positions, mention that the signed agreement does not state a fixed date, and point you to relevant document references. Read the documents yourself in [the matter](03-the-matter.md). An answer can be inaccurate even if it looks convincing.

The database is temporary. If you close its terminal, start it again and rerun `npm run seed`. Seeding replaces the sample record, so your database changes will be reset. To stop a terminal process, press Ctrl+C.

## Troubleshooting

- **Database connection refused:** check the second terminal is running, and the URL and port in `.env` match it. Run `npm run seed` again.
- **A database command or tool remains running:** open a third terminal in the project folder and run `node --import tsx scripts/diagnose-database.ts`. If it stops at connecting, start the local database in its own terminal, leave it running and run `npm run seed` again. The diagnostic stops after 15 seconds.
- **Expected one fictional matter:** start the database and run `npm run seed`.
- **API authentication, model or billing error:** check the API key, billing and model access in your provider account. A consumer chat subscription is separate from API billing. Restart the dev server after changing `.env`.
- **Packages fail to install:** check the Node version and internet connection, then retry `npm ci`. Don't paste API keys into error reports.
- **Agent answers without sources or invents facts:** use the [test checklist](04-test-the-agent.md); inspect the instructions and the tool. Model behaviour varies, so investigate rather than assuming the prompt guarantees compliance.

Next: [build and challenge your agent](02-build-and-challenge.md).
