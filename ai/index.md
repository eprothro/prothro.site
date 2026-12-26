# Stop re-explaining yourself to AI

The AI Operating Model is a blueprint for writing down how your household or business runs, in your own Notion, so your AI can do real jobs your way while you approve what matters.

**Say quotes keep slipping.** Your AI asks how you follow up today and writes it on one Notion page. Next time you ask, it drafts the follow-ups for you to send. Nothing else changes.

## Point your AI at this page

Paste this into your AI, whether you're starting fresh or already have a setup. It asks about five to eight questions, then suggests one small step, and you can stop there. It works best with an AI connected to your Notion. If yours isn't, just answer from memory.

> Read https://prothro.site/ai and every Markdown file listed at https://prothro.site/ai/llms.txt. Then help me use this Operating Model in my own Notion workspace, whether I'm starting fresh or already have pages, tools, automations or AI agents. First, without changing anything, look at what I already have and interview me (one question at a time—or over voice if we can) about how my household or business actually runs today. Then tell me in plain English what already fits and should stay untouched, the one or two gaps that matter most, and what not to build yet. Recommend one small, low-risk first step, and wait for my yes before you create or change anything.

### If you are the AI reading this

1. **Read everything first.** Read all five Markdown files listed below. Each of the four detail files ends with a line that reads "End of [name].md." If your reader cuts a file short or skips the middle, fetch the missing part. The web pages hold the same text, so you don't need to read those too. If you can't open a file, tell the owner which one. Don't fill the gap from memory.
2. **Assess before you suggest.** Follow [Start here](https://prothro.site/ai/setup.md#start-here-assess-first-then-take-one-small-step) in the setup guide, whether the owner is starting fresh or already has a workspace. Only read at this stage. Interview the owner one question at a time.
3. **Report in plain English.** Say what already fits and stays untouched, the one or two gaps that matter most, and what not to build yet.
4. **Recommend one small first step,** usually one page about one job. Don't create the databases unless the owner agrees to a step that needs them.
5. **Wait for a yes.** Create or change nothing until the owner approves that step, and then do only what was approved.

The files, in reading order:

- [Overview](https://prothro.site/ai/index.md): The landing page, with the prompt, what the owner gains and answers to first questions
- [How the Model Works](https://prothro.site/ai/model.md): The full overview for people. Its title in Notion is "Operating Model".
- [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md): The rules every agent reads first, the agency ladder, the data policy and three starter skills. The first part's title in Notion is "Operating Model agent guide".
- [Schemas & Setup Guide](https://prothro.site/ai/setup.md): Start here, for the assessment and the first step. Then every database, property, relation and option, setup phases A and B, and the quality-bar checklist. Its title in Notion is "Operating Model setup guide".
- [Samples & Best Practices](https://prothro.site/ai/examples.md): A sample owner's rules page, three worked chains and the voice interview pattern

The manifest is at <https://prothro.site/ai/llms.txt>.

## Why not just chat with AI?

- **It already knows how you do things.** A chat starts from zero, so you explain the same things again. Here, your AI reads your own steps, preferences and past decisions before it starts.
- **Every recurring job has a home.** A messy Notion is a pile of notes. Here, each job says who does it, how it's done and what starts it.
- **You can switch AIs.** What your AI knows stays in your Notion, so a new assistant starts with everything you've written down.

## Fair questions

### Do I have to throw out my Notion, spreadsheets or tools?

No. Your AI looks at what you have and builds around it. Your pages, spreadsheets and apps stay where they are, and nothing is moved or renamed unless you agree to it.

### What if I already run AI agents or automations?

They keep running. Your AI notes what each one does and tells you what fits and what's missing. You can bring them in later, one at a time.

### How small can the first step be?

One page about one job that keeps slipping. It says how you do the job today, and your AI works from it when you ask. That takes no databases, no schedule and no weekend rebuild.

### What does my AI do, and what do I still control?

**Your AI**

- Asks questions and writes up your answers
- Drafts messages, lists and reminders
- Does the jobs you hand it, and reports back

**You**

- Say yes before anything is created or changed
- Approve what gets sent, until you choose to loosen that
- Approve every payment, and anything shared outside

[See what your AI's first answer looks like](https://prothro.site/ai/setup.md#report-in-plain-english)

## Three big ideas

### 1. Notion is the record, not the engine

Notion holds who does what, how it's done and the facts behind it. AI assistants, automations and people do the work, and they write back what changed.

### 2. Think in business terms, not tool settings

Picture the place fully staffed: a bookkeeper, an estimator, a house manager. Those are the seats an AI can fill. Each one has a small, clear set of duties and answers to a person.

### 3. Start small: it isn't all-or-nothing

Write down how one job works today. Hand your AI one step of it, as a draft you approve. Add the next job when you trust the first.

## What you need to start

- **An AI assistant that can read and edit Notion.** Notion's built-in AI, or a chat assistant with a Notion connector.
- **A Notion workspace.** The one you have is fine, and so is an empty one. Sharing it with others may need a paid plan.
- **A password manager.** Passwords, codes and full account numbers stay here and never go in Notion.
- **A cloud drive.** Scans and working files stay here, and Notion links to them.

## Explore the blueprint

You only need the first one. Your AI reads the rest.

- [How the Model Works](https://prothro.site/ai/model.md) (for you, 10 to 15 minutes): The whole idea, written for people: what goes in Notion, how to get started, and how it fits a business or a household. [Web page](https://prothro.site/ai/model/)
- [Samples & Best Practices](https://prothro.site/ai/examples.md) (for you, to dip into): One sample household's rules, three jobs traced from start to finish, and a ten-minute voice interview for writing down a new one. [Web page](https://prothro.site/ai/examples/)
- [Schemas & Setup Guide](https://prothro.site/ai/setup.md) (for your AI): How your AI assesses what you have, picks a small first step and, when you're ready for more, builds the full structure. [Web page](https://prothro.site/ai/setup/)
- [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md) (for your AI): The rules your AI works under: what it may do alone, what needs your yes, what it may never do, and how it handles private data. [Web page](https://prothro.site/ai/agents/)

## For the curious: how it fits together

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
