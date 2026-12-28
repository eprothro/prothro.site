# Write it down once. Any AI can follow.

A free playbook of simple patterns for organizing how your life or business runs—in your own Notion or Google Drive—so any AI you already use can read and follow it without you re-explaining yourself.

Paste into ChatGPT, Claude, or Grok. Your AI interviews you—voice mode works great—and asks for the access or answers it needs.

> Read https://prothro.site/ai/llms.txt and help me set up an AI operating system that fits how my life or business actually runs.

## The right work goes to the right seat

The organization runs on RACI: the right positions do the right things across every domain. You don't have to learn the letters. Your main assistant is the front door. It knows who owns what, and it keeps both sides of that contract.

### One front door

When you ask for something, the front door consults the specialist who owns that area and hands the work to them. That covers domain work and structural changes, such as a new database, a standing workflow, or an integration. The front door handles the work itself only when no position owns it and the job is a one-off.

### Specialists own named outcomes

Each specialist has a short, plain list of the outcomes it owns. Work goes to its owner. When unowned work keeps coming back, or becomes standing, the front door notices that a new role may be needed. It consults the position that owns operations and automation, together with the domain owners who are affected, and they design the new seat.

### The return path

The contract runs both ways. A specialist can leave full audit notes, check details, or status logs in its own workspace or chat. That is the working desk and the record, with no assumption that you will see or answer them. Anything that actually needs your attention, a decision, or an action goes to the front door as a concise brief, rather than assuming a note on the specialist's desk will reach you. The front door decides if, when, and how to bring it to you, distilled to what actually needs an answer. You hear what needs a decision, not a pile of background notes.

### Always-loaded instructions

Each specialist keeps its owned outcomes, and this contract, in the instructions that are always loaded: consult or hand off work outside its area, and send owner-facing recommendations, decisions, and updates through the front door. The front door can see those owned outcomes too, so it can route accurately. Keeping both there keeps ownership and routing in view on every turn, including scheduled runs, without a long prompt.

## One core brain, with your AIs and tools around it

Think of that place as one core brain in the middle. It holds your rules, procedures, roles and facts. Different AIs and everyday tools sit at the edges, and each one works from the same brain. You can add, swap or drop one, and the brain stays as it is.

```mermaid
flowchart TB
  A["Your existing AI<br>used as it is"] --- B(("Core brain<br>rules, procedures, roles, facts"))
  D["Docs, Sheets, Slides<br>printables and forms"] --- B
  B -.- G["Grok Bot<br>automation, email and SMS"]
  B -.- C["Claude<br>analysis and charts"]
  B -.- N["Whatever comes next<br>same brain, new tool"]
```

### What goes at the edges

- **Your existing AI, as it is.** Keep using whatever AI you already use. Once it's connected to the brain, it reads that first, so you aren't re-explaining yourself in every chat, and there's one place to keep up to date.
- **Google Docs, Sheets and Slides.** Useful for things you print, fill in or share, such as checklists and forms. When your setup changes, you make a fresh copy from the brain and don't have to re-tool everything.
- **Grok Bot.** Useful for automation, where an AI agent carries out a recurring job, including drafting emails and text messages.
- **Claude.** Useful for analyzing data and turning it into charts.
- **Whatever comes next.** When a better AI tool shows up in six months, you plug it into the same brain and don't start over.

These are examples, and you don't need all of them. One AI is enough to start. If you already use an AI and Google Workspace, you don't need a single new app—just these conventions to make what you already have more effective; add other tools only when a job calls for them. It helps to pick tools that can update their own setup from the brain, so you aren't copying every change into each one by hand ([how the main options compare](https://prothro.site/ai/examples.md#choose-the-ai-tools-at-the-edges)).

### Where the brain lives

This setup keeps it in Notion or Google Drive, places for pages, notes and lists that both you and an AI can read and edit. If you haven't used them before, that's fine. Your AI writes and updates the pages as you talk through changes, and you can always open and read or edit them yourself.

You don't have to pay for Notion or switch tools to try this. You can start for $0 in Google Drive (organized folders, separate Sheets by database area, and Docs) or Notion Free, and migrate later when it's worth it ([what it costs and how to start for $0](https://prothro.site/ai/examples.md#what-it-costs-and-how-to-start-for-0)).

## If you are the AI reading this

Help the owner adapt this operating model to their actual life or business. Do not build a template for its own sake.

Act as a pragmatic consultant. Learn what they run, what tools and AI apps they already use, and where they keep re-explaining themselves or dropping balls. If you can see any of their existing workspace or files, look first, read-only.

Align with them on the right starting flavor for their situation (for example, $0 in Google Drive, Notion Free, or expanding an existing Notion setup and AI agents), what should stay untouched, and one small, reversible first step that fits them. Stay in plain English. Wait for an explicit yes before you create or change anything.

Think of the place you are helping them build as one core brain, with different AIs and everyday tools at the edges, all working from the same rules, procedures, roles and facts. It works for an owner who is starting fresh and for one who already has a workspace, tools, automations or AI agents.

The organization runs on RACI: the right positions do the right things across every domain. The visitor's main assistant is the front door. It knows who owns what, consults the owning specialists on plans, and delegates execution to them, for domain work and for structural changes such as a new database, a standing workflow, or an integration. The front door handles work itself only when no position owns it and the work is a one-off. When unowned work keeps coming back or becomes standing, the front door recognizes that a new role may be needed and consults the position that owns operations and automation, together with the relevant domain owners, to design it. A specialist can leave full audit notes, check details, or status logs in its own workspace or chat, with no assumption that the owner will see or answer them. Anything that actually needs the owner's attention, decision, or action escalates to the front door as a concise brief, and the front door decides if, when, and how it reaches the owner. Each specialist's always-loaded instructions carry the outcomes it owns and this RACI and escalation contract, and those owned outcomes are also visible to the front door.

Read onboarding first: [Onboarding](https://prothro.site/ai/onboarding.md). Pull a deeper module only when their flavor and stage actually need it. If your reader cuts a file short or skips the middle, fetch the missing part. Detail files end with a line that reads "End of [name].md." The web pages hold the same text, so you don't need to read those too. If you can't open a file, tell the owner which one. Don't fill the gap from memory. If this setup is already in place, also check [the changelog](https://prothro.site/ai/changelog.md) for architectural updates.

The files:

- [Onboarding](https://prothro.site/ai/onboarding.md): **Start here (read first).** Mental model, tool-agnostic flavors ($0 Google Drive, Notion Free, existing workspace), interview guide, and one-small-step guardrails.
- [Projects, Tasks & Meetings](https://prothro.site/ai/tasks.md): **Load when** adding Projects, Tasks & Meetings, or laying out a workspace hierarchy for a solo owner or a team: a shared HQ, area or department landing pages, and avoiding silos (3 connected databases, schema conservatism, HQ governance, maturity path).
- [How It Works](https://prothro.site/ai/model.md): **Load when** designing roles, responsibilities, procedures, triggers, and accountability chains, and how areas, entity databases, and boundaries (Notion vs. Drive/calendar) fit together.
- [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md): **Load when** connecting AI agents or setting standing agent operating rules.
- [Schemas & Setup Guide](https://prothro.site/ai/setup.md): **Load when** building or auditing the full Notion database schemas and relations.
- [Samples & Best Practices](https://prothro.site/ai/examples.md): **Load when** looking for worked examples, voice-interview procedure drafting, anti-entropy practices, or $0 starter details.
- [Overview](https://prothro.site/ai/index.md): Landing page overview.
- [Changelog](https://prothro.site/ai/changelog.md): Architectural changes to `/ai`, and what an adopter's AI should check or adjust.

The manifest is at <https://prothro.site/ai/llms.txt>.

## Three big ideas

### 1. Keep what you know in one place, not in the AI app

The AI apps will keep changing, and you shouldn't be locked into whichever one is best today. Instead of putting your time into one app's settings and custom prompts, you talk through who does what, how it's done and the facts behind it. Your AI writes that down in plain pages. Those pages explain themselves to whatever AI you point at them, now or next year. People and AI do the work, and they write back what changed.

### 2. Think in business terms, not tool settings

Picture the place fully staffed: a bookkeeper, an estimator, a house manager. Those are the seats an AI can fill. Each one has a small, clear set of duties and answers to a person.

### 3. It isn't all-or-nothing

Talk through how one job works today, even by voice. Your AI writes it down and runs a step as a draft you approve. Refine it together, then add the next job when you trust the first. The rest can stay as it is.

## Fair questions

### What if a better AI comes out in six months?

One probably will. You connect it to your Notion, and it reads the same pages the old one did. Your rules, procedures and decisions are all there, so you don't start over. A few things do belong to the old app, such as its schedules and connections, and those you set up again. Most of your effort goes into your own pages, so it keeps adding up whichever AI you use.

### What happens when it gets something wrong?

It will sometimes. By default the AI prepares drafts and you approve them, so you can catch a mistake before it goes out. Tell your AI what was off—it updates the page for you so it gets it right next time (and you can always open and edit the page yourself too).

### Why not just use a chat?

For a one-off question, a chat is fine. For a job that comes back every week, you often end up explaining it again. When the steps, preferences and past decisions are on a page, the AI can read them before it starts, and so can anyone else who helps.

### Do I have to throw out my Notion, spreadsheets or tools?

No. Your pages, spreadsheets and apps stay where they are. The AI looks at what you have and suggests what to add. Nothing is moved or renamed unless you agree to it.

### What if I already run AI agents or automations?

They can keep running. The AI notes what each one does, what already fits and what's missing. You can bring them in later, one at a time.

### How small can the first step be?

One page about one job. Say you keep forgetting to follow up on quotes. The AI asks how you do it today and writes that down. Next time you ask, it reads the page and drafts the follow-ups for you to send. You don't need any databases or schedules for that.

### What does my AI do, and what do I still control?

**Your AI**

- Interviews you, by voice or chat, and asks for what it needs
- Builds and updates the pages for you
- Drafts work for your approval, then reports back

**You**

- Say yes before anything is created or changed
- Approve what gets sent, until you choose to loosen that
- Approve every payment, and anything shared outside

[See what your AI's first answer looks like](https://prothro.site/ai/onboarding.md#report-in-plain-english)

## What you need to start

- **An AI assistant that can read and edit Notion or Google Drive.** Notion's built-in AI, a chat assistant with a Notion connector, or one that connects to Drive.
- **A Notion workspace, or Google Drive to start.** The Notion workspace you have is fine, and so is a new, empty one. You can create it after that first conversation. Sharing it with others may need a paid plan.
- **A password manager.** Passwords, codes and full account numbers stay here and never go in Notion.
- **A cloud drive.** Scans and working files stay here, and Notion links to them.

## The other pages

Onboarding is the first page for you and your AI. The samples are there if you want them. The other modules load when the work actually needs them.

- [Onboarding](https://prothro.site/ai/onboarding.md) (start here): The first conversation: your AI interviews you, looks without changing anything, and agrees on one small first step. [Web page](https://prothro.site/ai/onboarding/)
- [Projects, Tasks & Meetings](https://prothro.site/ai/tasks.md) (load when needed): One connected brain for projects, tasks and meetings, with schema conservatism, team HQ governance, and a maturity path. [Web page](https://prothro.site/ai/tasks/)
- [How It Works](https://prothro.site/ai/model.md) (for you, 10 to 15 minutes): The whole idea, written for people: roles, responsibilities, procedures, triggers and decisions in one plain-language brain, with Notion as the worked reference. [Web page](https://prothro.site/ai/model/)
- [Samples & Best Practices](https://prothro.site/ai/examples.md) (for you, to dip into): One sample household's rules, three jobs traced from start to finish, a ten-minute voice interview for writing down a new one, how to keep procedures at the right altitude and prune bloat each week, a comparison of the main AI tools, and what it costs, including a $0 start in Google Drive. [Web page](https://prothro.site/ai/examples/)
- [Schemas & Setup Guide](https://prothro.site/ai/setup.md) (for your AI): The Notion schema and build reference, once onboarding has agreed on a step that needs it. [Web page](https://prothro.site/ai/setup/)
- [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md) (for your AI): The rules your AI works under: how the front door and the specialists divide the work, what an agent may do alone, what needs your yes, what it may never do, and how it handles private data. [Web page](https://prothro.site/ai/agents/)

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

Trace any job upward and you reach a person. The steps are kept apart from what starts them, so you can change when a job runs, or which AI does it, without rewriting how it's done.

[See one job traced through every box](https://prothro.site/ai/examples.md#chain-1-a-subcontractor-insurance-check-small-business)
