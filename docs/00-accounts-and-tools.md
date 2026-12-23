# Before you begin: accounts, tools and costs

Use the [ordered builder checklist](00-builder-checklist.md) to track your progress through this guide and the rest of the project.

You do not need to be a programmer to start. This is a real engineering project, though, and some steps will be unfamiliar. Allow several short sessions. Installing the tools and opening your first working agent may take a few hours, especially if this is your first time using a terminal. Pause at any checkpoint and come back later.

## What you are putting together

| Tool or account | What it does in this project | Do I need an account? | Cost to check |
|---|---|---|---|
| [GitHub](https://github.com/signup) | Holds your own copy of the project and its history. | Yes. A free personal account is sufficient for the exercise. | GitHub Free is available. |
| [ChatGPT and Codex](https://chatgpt.com/features/codex-get-started/) | Codex is your optional coding partner: it can explain files, help you investigate an error and propose changes. | A ChatGPT account is needed to sign into Codex. You can complete the project without Codex. | Codex availability and included usage depend on your plan and workspace; check [current plan information](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan). Do not assume unlimited use. |
| [OpenAI API platform](https://platform.openai.com/) | Provides the model used by **your agent** when you chat with it in Mastra Studio. | Yes, for the OpenAI-based example, even if you already use ChatGPT. Sign in and set up API access. | **API use is billed separately from ChatGPT/Codex.** Check [API pricing](https://openai.com/api/pricing/), billing and model access. Credit or a payment method may be required. Set a budget or usage alerts where available. |
| [SurrealDB](https://surrealdb.com/) | The database where the fictional matter is stored. We install and run it on your computer. | **No account is required for the local version.** An optional [SurrealDB account](https://surrealdb.com/docs/operate/organisations/sign-in) gives you access to its cloud tools if you want to explore later. | The local database used here is free to run. Cloud offers a free option; check the current limits and billing before creating cloud resources. |
| [Mastra](https://mastra.ai/) | The framework that runs your agent and supplies the local Studio interface. | **No account is required for local Mastra Studio.** You can optionally sign up at [Mastra Platform](https://projects.mastra.ai/) to explore its hosted services later. | The local framework and Studio are used here without a platform subscription. Hosted services and model usage have separate plans and charges; review them before enabling anything. |
| [Node.js](https://nodejs.org/) and [Git](https://git-scm.com/downloads) | Run the project and manage its version history. | No. Install both on your computer. | Free. |
| [Visual Studio Code](https://code.visualstudio.com/) | A text editor for reading and changing the project. | No account required for the basic editor. | Free. |

**The important distinction:** Codex can help *you build* the agent using your ChatGPT account. The agent you run in Mastra makes its own model calls using an **API key**. Signing into one does not automatically pay for or configure the other. This starter uses an OpenAI API key directly; a Mastra Gateway key is a different setup and isn't required here.

## Step 1: create your GitHub account

1. Go to [github.com/signup](https://github.com/signup) and follow the sign-up steps. Select the free personal option if asked.
2. Verify your email and complete GitHub's sign-in and security prompts.
3. Note your **username**. You will use it to identify your own copy of the project.
4. Open the [LAWV matter agent repository](https://github.com/jon-aiken/lawv-matter-agent) while signed in.

**Checkpoint:** You can see your GitHub profile and the LAWV repository. You do not need to pay for GitHub to fork this public project.

## Step 2: set up Codex as your coding partner

This step is recommended, but optional: the written instructions work without it. A different coding assistant can also help.

1. Create or sign into your [ChatGPT account](https://chatgpt.com/). Check that Codex is available on your plan and workspace; usage limits vary.
2. Follow [OpenAI's Codex getting-started guide](https://chatgpt.com/features/codex-get-started/) to open Codex and sign in with ChatGPT. If using the desktop experience, install the app and choose Codex as described in that guide. Availability can vary by operating system, account and organisation.
3. After you have downloaded your own copy of the project in the next guide, choose its `lawv-matter-agent` folder as the working folder. You can use Codex to help with setup too: tell it your operating system and the step where you are stuck.
4. Try asking: **“I am new to software development. Explain this project, what each folder does, and what I need to do first. Do not change any files yet.”**

Codex can be wrong. Ask it to explain each change, review what it proposes, and check the result. Do not paste API keys, passwords, real client material or privileged information into a prompt. If you share an error, remove secrets first. Follow your organisation's policies if using an employer-managed device or account.

**Checkpoint:** You can open Codex and ask a question, or you have decided to follow the written guide without it.

## Step 3: create your OpenAI API access

1. Go to [platform.openai.com](https://platform.openai.com/) and sign in or create an account. You may use the same identity as ChatGPT, but the API platform has separate billing and settings.
2. Check the API account's billing and usage settings. If the provider requires a payment method or prepaid credit, decide whether you are comfortable with that before continuing. Review the [current API prices](https://openai.com/api/pricing/) and your available models; choose spending limits or alerts where available.
3. In the API platform, create a secret API key. The next guide tells you how to put it into a local `.env` file. Keep the key private and never put it in the repository, a chat, an email or a screenshot.
4. If the model shown in `.env.example` is unavailable to your API account, select another available OpenAI model that supports tool calling and change `MODEL_ID` in `.env`. Check its current price first.

**Checkpoint:** You have API access and understand that each agent run may incur a charge. Creating a ChatGPT account alone does not give the agent API access.

## Step 4: create your SurrealDB and Mastra accounts

You asked for a hands-on build, so the core guide runs the database and agent on your own computer. Create these accounts so you can explore the visual tools:

- **SurrealDB:** Visit [SurrealDB](https://surrealdb.com/) and follow the link to sign up or sign in to its cloud/Studio service. Verify your account as prompted. The [cloud and visual Studio guide](06-cloud-and-studio.md) walks you through creating a free instance and connecting the project.
- **Mastra:** Visit [Mastra Platform](https://projects.mastra.ai/) and follow the account-creation prompts. You will use local Mastra Studio in a browser to test the agent; a hosted project, gateway key or deployment is a separate step.

Don't enter the sample root credentials or fictional exercise data into a cloud service unless you deliberately choose to explore that service and understand its configuration. Free tiers and availability can change; check before provisioning or upgrading.

## A few terms before you continue

- **Repository:** a project folder tracked by Git. GitHub hosts a copy online.
- **Fork:** your own GitHub copy of someone else's repository.
- **Terminal:** a window where you type commands to your computer. The text before the cursor is a prompt, not something to copy.
- **Local:** running on your own computer. `localhost` is a way to refer to it.
- **Server:** a program that waits for requests. The SurrealDB server must stay running in its own terminal while the agent uses it.
- **Environment file (`.env`):** a local configuration file that can contain secrets. This project is set up to keep it out of Git.
- **Model:** the AI service that produces responses. **Agent:** the software around the model, including its instructions and tools.

Next: [install the tools and start your agent](01-start-here.md). To put the fictional matter in your SurrealDB dashboard, follow [the cloud and visual Studio guide](06-cloud-and-studio.md).
