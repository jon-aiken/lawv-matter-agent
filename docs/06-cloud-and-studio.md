# Explore the project in SurrealDB Cloud and Mastra

**Status:** This cloud walkthrough and database-scoped connection are a new learning path and have not yet been verified end to end against a live SurrealDB Cloud instance. The local path has been tested. If you try cloud and get stuck, use the local route while the cloud guide is validated.

This chapter gives you two visual interfaces:

- **SurrealDB Studio**, signed in to your SurrealDB account, where you create a cloud database and inspect the fictional matter.
- **Mastra Studio**, opened in your browser, where you can see the agent, its instructions, tool calls and answers.

The SurrealDB database runs in the cloud; the agent and Mastra Studio run on your computer in this version. Creating a Mastra Platform account does **not** automatically deploy your local agent into the hosted dashboard. A separate hosted deployment would be needed; see the last section before considering one.

Cloud services have free tiers and limits that can change. Review the current instance type, region, usage and any payment terms before creating anything. Model calls still use the separately billed OpenAI API. Use **fictional data only**.

## 1. Create your SurrealDB account and free instance

1. Open [SurrealDB Studio](https://studio.surrealdb.com/), sign up or sign in, and complete the account verification and organisation setup the service requests.
2. Choose to create a cloud instance. Give it a recognisable name such as `lawv-learning` and select an available free instance type and an appropriate region. Review its limits and the displayed price **before** confirming. Do not enable paid options for this exercise unless you choose to.
3. Wait for the instance to be ready. Open it in Studio.
4. Use the namespace and database selectors to create a namespace named `lawv` and a database within it named `christmas_build`. If Studio asks for a different valid name, use it consistently in the configuration below.

**Checkpoint:** You can select your instance, namespace and database in SurrealDB Studio. At this point the fictional matter has not been loaded yet.

## 2. Create a database user for the exercise

Your SurrealDB account login lets you use the dashboard. The agent needs a **separate database system user** to connect to your instance; your dashboard password is not the credential to put in the project.

In Studio, open your instance's **Authentication** panel, choose the `lawv` namespace and `christmas_build` database, and add a **database-level system user** for that database. Give it a distinctive username, a strong unique password and an **Editor** role so it can create and read the fictional matter. Record the username and password securely. Do not use `root` / `root` on a cloud service. If the interface is different, use SurrealDB's [SDK connection guide](https://surrealdb.com/docs/operate/instances/connect/via-sdk) and [system-user documentation](https://surrealdb.com/docs/learn/security/authentication/users); make sure the user is scoped to the database, not root.

**Checkpoint:** The namespace, database and database user exist. Your SurrealDB Cloud account, instance and its database user are three different things.

## 3. Connect your project to the cloud database

First complete the account creation, software installation and fork steps in the [setup guide](01-start-here.md), including `npm ci` and the creation of your `.env` file. Do not start the local database when following this cloud path.

1. In your instance, select **Connect** and choose JavaScript/SDK. Copy the **instance endpoint** from the connection details; do not copy a generated token or password into a public place. Follow the [SurrealDB connection guide](https://surrealdb.com/docs/operate/instances/connect/via-sdk) if you need help identifying the endpoint. It normally begins with `wss://` and ends with `/rpc`; use the endpoint shown for your instance.
2. Open the project folder's `.env` file in your editor. Set the values below using **your own** endpoint and database user. Keep your existing OpenAI API key and `MODEL_ID` in this file. The following values are placeholders, not credentials:

```dotenv
SURREAL_URL=wss://YOUR-INSTANCE-ENDPOINT/rpc
SURREAL_AUTH_SCOPE=database
SURREAL_USER=YOUR-DATABASE-USERNAME
SURREAL_PASSWORD=YOUR-DATABASE-PASSWORD
SURREAL_NAMESPACE=lawv
SURREAL_DATABASE=christmas_build
```

3. Save `.env` locally. Use the exact instance endpoint and the username and password of the database-scoped user you created. If a password contains characters such as `#` or spaces, quote its value according to dotenv syntax. Never commit `.env`, share its contents or put secrets in a Codex prompt.
4. In a terminal opened in the project folder, run:

```bash
npm run seed
node --import tsx scripts/diagnose-database.ts
```

You should see `Fictional matter saved` followed by the diagnostic reporting one matter, `Harbour Studio and Northstar Digital`. Seeding again replaces that sample record, including any changes you made to it. If either command fails, review the endpoint, namespace, database, user scope, role and password; also confirm the instance is ready and reachable. Don't paste secrets into an error report.

5. Return to SurrealDB Studio. Select `lawv` and `christmas_build`, open the query editor and run:

```surql
SELECT * FROM matter;
```

Open the returned record and inspect its `documents` and `assertions`. Notice how each assertion names the person who makes it and references a source. This starter stores them inside **one matter record**; it does not yet model separate graph edges.

**Checkpoint:** You can see the same fictional matter in SurrealDB Studio that your local project retrieves. The cloud data persists according to the instance's service terms and lifecycle; deleting or resetting the instance removes it.

## 4. Create your Mastra account and open your agent visually

1. Visit [Mastra Platform](https://projects.mastra.ai/) and follow its prompts to create or sign in to an account and an organisation. Check the current free-plan terms and any usage limits.
2. Return to your project terminal and run:

```bash
npm run dev
```

3. Open the **Studio** address printed in the terminal, normally `http://localhost:4111`. This is a browser interface served by your local project, not the hosted Mastra Platform dashboard. Choose **LAWV Matter Agent**.
4. The starter agent is incomplete. Follow the [guided build](02-build-and-challenge.md) to implement its tool and evidence instructions. Then ask: “What is disputed about the delivery date? Cite the sources.” Open the tool call to see what the agent retrieved. Return to SurrealDB Studio and compare the answer with the stored documents.

**Checkpoint:** You have a Mastra account, your agent in local Mastra Studio (after completing the guided build), and its matter in SurrealDB Cloud. Signing into Mastra Platform does not connect or upload this agent by itself.

## 5. Hosted Mastra Studio: a further project

Mastra Platform also supports [deploying a hosted Studio](https://mastra.ai/docs/mastra-platform/deploy/studio) and [linking a GitHub repository](https://mastra.ai/docs/mastra-platform/deploy/github). That is a separate deployment, and is **not configured or tested** by this beginner exercise. It can involve charges, granting a GitHub app repository access, uploading environment variables and making network services accessible.

Mastra says its platform sign-in protects the hosted Studio UI; the application's API routes require their own authentication configuration and may otherwise be open. This starter does not configure server authentication. Do not deploy it as a public server or copy your `.env` blindly into a deployment. If you take this further, review the deployment target, API authentication, access permissions, secret handling, costs and the current Mastra documentation first. Keep using fictional information.

## Coming back later

Your cloud matter is separate from the temporary local database. To reconnect later, open a terminal in your project folder and run `npm run dev`, then open the local Studio URL. Make sure your cloud instance is available and `.env` still points to it. Run `npm run seed` only when you want to restore the original sample record.
