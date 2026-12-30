# Write it down once. Delegate with confidence.

A free playbook for keeping how your life or business runs in one Shared Brain: a portable, structured workspace in your own Notion or Google Drive that any AI can read and operate, so you stop re-explaining yourself.

Paste it into your AI, and it'll interview you and recommend where to start. Voice mode works great.

> Read https://prothro.site/ai/start.txt and help me set this up for my life or business.

## One Shared Brain, with your AIs and tools around it

Think of that place as one Shared Brain in the middle. It holds your rules, procedures, roles and facts. Different AIs and everyday tools sit at the edges, and each one works from the same brain. You can add, swap or drop one, and the brain stays as it is. One AI is enough to start.

```mermaid
flowchart TB
  Y["You<br>read, decide, approve"] --- B(("Shared Brain<br>Notion or Google Drive"))
  C["ChatGPT"] --- B
  L["Claude"] --- B
  G["Grok"] --- B
  N["Any later AI"] --- B
```

### What goes at the edges

- **Your existing AI, as it is.** Keep using whatever AI you already use. Once it's connected to the brain, it reads that first, so you aren't re-explaining yourself in every chat, and there's one place to keep up to date.
- **Google Docs, Sheets and Slides.** When the Shared Brain lives in Google Drive, Docs and Sheets hold it. When it lives in Notion, Docs, Sheets and Slides are useful for things you print, fill in or share, such as checklists and forms. When your setup changes, you make a fresh copy from the brain and don't have to re-tool everything.
- **Grok Bot.** Useful for automation, where an AI agent carries out a recurring job, including drafting emails and text messages.
- **Claude.** Useful for analyzing data and turning it into charts.
- **Whatever comes next.** When a better AI tool shows up in six months, you plug it into the same brain and don't start over.

These are examples, and you don't need all of them. One AI is enough to start. If you already use an AI and Google Workspace, you don't need a single new app—just these conventions to make what you already have more effective; add other tools only when a job calls for them. It helps to pick tools that can update their own setup from the brain, so you aren't copying every change into each one by hand ([how the main options compare](https://prothro.site/ai/practices.md#choose-the-ai-tools-at-the-edges)).

### Where the brain lives

This setup keeps it in Notion or Google Drive, places for pages, notes and lists that both you and an AI can read and edit. If you haven't used them before, that's fine. Your AI writes and updates the pages as you talk through changes, and you can always open and read or edit them yourself.

You don't have to pay for Notion or switch tools. You can start for $0 in Google Drive with one plain doc for one job and keep growing there with Sheets and linked Docs, or start with Notion Free. Moving to Notion is an option when you want connected records together on one page ([what it costs and how to start for $0](https://prothro.site/ai/practices.md#what-it-costs-and-how-to-start-for-0)).

## If you are the AI reading this

Help the owner adapt this operating model to their actual life or business. Do not build a template for its own sake.

Act as a pragmatic consultant. Learn what they run, what tools and AI apps they already use, and where they keep re-explaining themselves or dropping balls. If you can see any of their existing workspace or files, look first, read-only.

Once you understand their situation, leave what works alone and recommend, in a few sentences, one useful, reversible next step and the right starting flavor (for example, $0 in Google Drive as one plain doc for one job, Notion Free, or expanding an existing Notion setup and AI agents). Stay in plain English. Wait for an explicit yes before you create or change anything. This setup requires an AI that can read and edit the owner's Shared Brain. Get a connection to their chosen Google Drive or Notion working before you build anything, as described in [Onboarding](https://prothro.site/ai/onboarding.md#connect-to-the-owners-google-drive-or-notion).

Think of the place you are helping them build as one core brain, with different AIs and everyday tools at the edges, all working from the same rules, procedures, roles and facts. It works for an owner who is starting fresh and for one who already has a workspace, tools, automations or AI agents. One AI working with that workspace is enough to start. Multi-agent routing lives on the Agent Guide, and only when the owner grows into several cooperating agents: the front door sends requests, corrections, and new information to the specialist whose recorded responsibilities cover that subject, and sends anything else to Operations / Automation, apart from quick one-off questions and unowned one-offs.

The `.md` files, `/ai/llms.txt`, and `/ai/changelog.md` are the authoritative AI spec. The HTML pages are the human guide. Read the Markdown files. If your reader cuts a file short or skips the middle, fetch the missing part. Detail files end with a line that reads "End of [name].md." If you can't open a file, tell the owner which one. Don't fill the gap from memory.

Read onboarding first: [Onboarding](https://prothro.site/ai/onboarding.md). Pull a deeper module only when their flavor and stage actually need it. The Operations / Automation role owns how work is organized, including which positions and responsibilities exist and what each covers, and how workflows, shared databases, and integrations are set up. It also owns the operating policies that apply to every bot and keeps the setup healthy. If this setup is already in place and has a weekly audit, that role's weekly audit procedure reads [the changelog](https://prothro.site/ai/changelog.md), applies high-confidence, low-risk improvements within the owner's autonomy rules, and escalates lower-confidence or consequential questions through the front door. If the setup is growing and has no recurring audit, use [When to add a recurring audit](https://prothro.site/ai/onboarding.md#when-to-add-a-recurring-audit) to decide whether to recommend one.

The files:

- [Onboarding](https://prothro.site/ai/onboarding.md): **Start here (read first).** Mental model, tool-agnostic flavors ($0 Google Drive as one plain doc for one job, Notion Free, existing workspace), interview guide, one-small-step guardrails, and connecting to Google Drive or Notion.
- [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md): **Load when** the owner's Shared Brain is in Google Drive and grows past one doc: home Doc, one Sheet tab per list, stable IDs and file links, linked Docs for procedures and transcripts, careful edits, existing sheets, and checking the connection.
- [Projects, Tasks & Meetings](https://prothro.site/ai/tasks.md): **Load when** adding Projects, Tasks & Meetings, or laying out a workspace hierarchy for a solo owner or a team: a shared HQ, area or department landing pages, and avoiding silos (3 connected databases, schema conservatism, HQ governance, maturity path).
- [How It Works](https://prothro.site/ai/model.md): **Load when** designing roles, responsibilities, procedures, triggers, and accountability chains, and how areas, entity databases, and boundaries (Notion vs. Drive/calendar) fit together.
- [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md): **Load when** connecting AI agents or setting standing operating policies. The multi-agent scaling layer lives here, for a visitor who grows into several cooperating agents.
- [Schemas & Setup Guide](https://prothro.site/ai/setup.md): **Load when** building or auditing the full Notion database schemas and relations.
- [Best practices, AI tools and costs](https://prothro.site/ai/practices.md): **Load when** choosing AI tools, comparing their real-world strengths and tradeoffs, working out costs or a $0 start, drafting a role or procedure with a voice interview, or running an anti-entropy audit. A $0 Drive start is one plain doc for one job; organized folders and Sheets come later.
- [Sample policies and worked examples](https://prothro.site/ai/examples.md): **Load when** looking for a sample household Operating policies page or worked chains that trace a job through its role, responsibilities, procedures and triggers.
- [Overview](https://prothro.site/ai/index.md): Landing page overview.
- [Changelog](https://prothro.site/ai/changelog.md): Architectural changes to `/ai`, and what an adopter's AI should check or adjust.

The manifest is at <https://prothro.site/ai/llms.txt>.

## Three big ideas

### 1. Keep what you know in one Shared Brain, not in the AI app

The AI apps will keep changing, and you shouldn't be locked into whichever one is best today. Instead of putting your time into one app's settings and custom prompts, you talk through who does what, how it's done and the facts behind it. Your AI writes that down in plain pages. Those pages explain themselves to whatever AI you point at them, now or next year. People and AI do the work, and they write back what changed.

### 2. Think in real position names, not tool settings

Picture the place fully staffed: a bookkeeper, an estimator, a house manager. Those are the seats an AI can fill. Each one has a real, domain-aware name and a small, clear set of duties, and answers to a person. Generic labels such as Helper or Bot 1 do not tell anyone who owns the work.

### 3. It isn't all-or-nothing

Talk through how one job works today, even by voice. Your AI writes it down and recommends what to do for one step, then waits for your approval. Refine it together, then add the next job when you trust the first. The rest can stay as it is.

## Fair questions

### What if a better AI comes out in six months?

One probably will. You connect it to your Shared Brain, in Notion or Google Drive, and it reads the same pages the old one did. Your rules, procedures and decisions are all there, so you don't start over. A few things do belong to the old app, such as its schedules and connections, and those you set up again. Most of your effort goes into your own pages, so it keeps adding up whichever AI you use.

### What happens when my AI gets something wrong?

It will sometimes. By default the AI makes recommendations and you decide before anything happens, so you can catch a mistake before it goes out. Tell your AI what was off—it updates the page for you so it gets it right next time (and you can always open and edit the page yourself too).

### Why not just use a chat?

For a one-off question, a chat is fine. For a job that comes back every week, you often end up explaining it again. When the steps, preferences and past decisions are on a page, the AI can read them before it starts, and so can anyone else who helps.

### Do I have to throw out my Notion, spreadsheets or tools?

No. Your pages, spreadsheets and apps stay where they are. The AI looks at what you have and suggests what to add. Nothing is moved or renamed unless you agree to it.

### What if I already run AI agents or automations?

They can keep running. The AI learns what each one does and leaves the ones that work as they are. You can bring them in later, one at a time.

### How small can the first step be?

One page about one job. Say you keep forgetting to follow up on quotes. The AI asks how you do it today and writes that down. Next time you ask, it reads the page and drafts the follow-ups for you to send. You don't need any databases or schedules for that.

### What does my AI do, and what do I still control?

**Your AI**

- Interviews you, by voice or chat, and asks for what it needs
- Builds and updates the pages for you
- Recommends what to do, waits for your decision, then reports back

**You**

- Say yes before anything is created or changed
- Approve what gets sent, until you choose to loosen that
- Approve every payment, and anything shared outside

[See an example of what your AI recommends](https://prothro.site/ai/onboarding.md#recommend-one-useful-next-step)

## What you need to start

- **An AI assistant that can read and edit Notion or Google Drive.** Notion's built-in AI, a chat assistant with a Notion connector, or one that connects to Drive.
- **A Google Drive account or a Notion workspace.** Either can hold the whole Shared Brain. The one you have is fine, and so is a new, empty one. You can create it after that first conversation. Sharing a Notion workspace with others may need a paid plan.
- **A password manager.** Passwords, codes and full account numbers stay here and never go in the Shared Brain.
- **A cloud drive.** Scans and working files stay here, and the Shared Brain links to them. If the Shared Brain is in Google Drive, keep scans and working files in their own folder, separate from the Docs and Sheets that hold the brain.

## The other pages

Onboarding is the first page to read. The rest are here when the work needs them.

- [Onboarding](https://prothro.site/ai/onboarding.md) (start here): The first conversation: your AI interviews you, looks without changing anything, and agrees on one small first step. [Web page](https://prothro.site/ai/onboarding/)
- [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md): **Load when** the owner's Shared Brain is in Google Drive and grows past one doc: home Doc, one Sheet tab per list, stable IDs and file links, linked Docs for procedures and transcripts, careful edits, existing sheets, and checking the connection.
- [Projects, Tasks & Meetings](https://prothro.site/ai/tasks.md): One connected Shared Brain for projects, tasks and meetings, with a light structure, team headquarters, and a maturity path. [Web page](https://prothro.site/ai/tasks/)
- [How It Works](https://prothro.site/ai/model.md): The whole idea: roles, responsibilities, procedures, triggers and decisions in one Shared Brain, in Notion or Google Drive. [Web page](https://prothro.site/ai/model/)
- [Best practices, AI tools and costs](https://prothro.site/ai/practices.md): A comparison of the main AI tools and their real-world strengths and tradeoffs, what a setup costs, a $0 start in Google Drive, a ten-minute voice interview, and the weekly audit. AI-only; the human guide is on [Samples](https://prothro.site/ai/examples/).
- [Sample policies and worked examples](https://prothro.site/ai/examples.md): One sample household's operating policies and three jobs traced from start to finish. [Web page](https://prothro.site/ai/examples/)
- [Schemas & Setup Guide](https://prothro.site/ai/setup.md): The Notion schema and build reference, once onboarding has agreed on a step that needs it. [Web page](https://prothro.site/ai/setup/)
- [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md): Standing operating policies, the agency ladder, and the multi-agent scaling layer. [Web page](https://prothro.site/ai/agents/)
- [Updates](https://prothro.site/ai/updates/): Human-scannable summary of playbook changes. Architectural notes for an AI live in [changelog.md](https://prothro.site/ai/changelog.md).

## How it fits together

You don't have to learn these words. Your AI uses them to file what you tell it, so that every job has someone responsible, a set of steps and something that starts it.

```mermaid
flowchart LR
  D["Department"] -->|staffed by| P["Position"]
  P -->|has| R["Role"]
  R -->|owns| O["Responsibility"]
  O -->|fulfilled by| C["Procedure"]
  C -->|started by| T["Trigger"]
  A["Agent"] -->|holds| P
  P -->|performs| C
  K["Skills"] -->|shared across| C
  S["Systems"] -->|support| C
  P -.->|accountability traces up to| H["Person"]
  R -.-> H
  O -.-> H
  C -.-> H
```

A person is ultimately responsible for every job. The steps are kept apart from what starts them, so you can change when a job runs, or which AI does it, without rewriting how it's done.

[See one job traced through every box](https://prothro.site/ai/examples.md#chain-1-a-subcontractor-insurance-check-small-business)
