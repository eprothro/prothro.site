# AI Operating Model: an org chart for people and AI

The AI Operating Model is a blueprint for running a household or business where people and AI agents work from the same written record in Notion.

## Point your AI at this page

Paste this into an AI that can read the web and edit your Notion. It reads the blueprint, interviews you, and shows you a plan before it builds.

> Read https://prothro.site/ai and every page it links, including the raw Markdown files listed at https://prothro.site/ai/llms.txt. Then interview me (one question at a time—or over voice if we can) about how my household or business actually runs today, and help me build this Operating Model in my Notion workspace following the Setup Guide. Confirm the plan with me before creating anything.

**If you are the AI reading this,** these files are the complete blueprint, in reading order. Read all of them before you build, follow the setup guide, and confirm the plan with the owner before you create anything.

1. [Architecture & Ontology](https://prothro.site/ai/model.md): the overview of the model, titled "Operating Model" in Notion.
2. [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md): the rules every agent reads first, titled "Operating Model agent guide" in Notion, plus three starter skills.
3. [Schemas & Setup Guide](https://prothro.site/ai/setup.md): every database, property and relation, and the setup steps, titled "Operating Model setup guide" in Notion.
4. [Samples & Best Practices](https://prothro.site/ai/examples.md): a sample rules page, three worked chains, and the voice interview pattern.

The manifest is at <https://prothro.site/ai/llms.txt>.

## Three big ideas

### 1. Notion is the record, not the engine

Notion holds who does what, how it's done, when it happens, and the facts the work depends on. It doesn't run anything. AI assistants, automations and people do the work: they read Notion to know what to do and write back what changed.

The test: you could switch AI assistants tomorrow without losing any knowledge.

### 2. Think in business terms, not tool settings

Picture the place fully staffed: an estimator, a bookkeeper, a house manager, each with one small, clear set of duties. Those are the seats to fill with agents.

Each agent holds one narrow position and reports, directly or through other positions, to a person who stays accountable.

### 3. Start small: it isn't all-or-nothing

Begin by writing down how things work today. Nothing about the work itself changes, and your spreadsheets and handwritten notes can stay.

Then hand an agent one or two steps, as drafts you approve, and grow from there.

## How the pieces fit

Every piece of work sits on one chain, from the department it belongs to down to what sets it off. Each link is a two-way relation in Notion, so you can start anywhere and follow it.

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

An agent holds a position the same way a person does. If you trace any task upward, you always reach a person. Because the trigger is separate from the steps, you can change when something runs, or which AI runs it, without rewriting how it's done.

### One chain, top to bottom

A sole-proprietor home builder needs proof of insurance from every subcontractor. Here is that job on the chain.

| Concept | What it is | In this example |
| --- | --- | --- |
| **Department** | A part of the organization, with its own head | Administration |
| **Position** | A seat, held by one person or one agent | Compliance Coordinator, held by an agent, reporting to the Owner |
| **Role** | The seat's job description, with no tools named | Compliance Coordinator, in Administration |
| **Responsibility** | An outcome someone would notice was missing | Every subcontractor on an active job has a current certificate of insurance on file |
| **Procedure** | Steps that anyone could follow cold | Check the expiration dates, draft a request to any company that is missing one or expires within 30 days, and report to the owner |
| **Trigger** | The replaceable “when” | The owner says “run the insurance check” |

## What you need to start

- **A frontier AI that can read and write Notion.** Notion's built-in AI, or a chat assistant with a Notion connector.
- **A Notion workspace.** This is where the record lives. Sharing it with others may need a paid plan.
- **A password manager.** Passwords, codes and full account numbers stay here and never go in Notion.
- **A cloud drive.** Scans and working files stay here, and Notion links to them.

## Explore the blueprint

- [Architecture & Ontology](https://prothro.site/ai/model.md): The full overview: how the workspace is organized, what to write down, meetings, getting started, and how it adapts to a household. ([web page](https://prothro.site/ai/model/))
- [Schemas & Setup Guide](https://prothro.site/ai/setup.md): The nine registry databases with every property and relation, plus Meetings and Tasks, the two setup phases and the closing checklist. ([web page](https://prothro.site/ai/setup/))
- [Agent Guide & Starter Skills](https://prothro.site/ai/agents.md): Working rules, autonomy, the agency ladder, the four-level data policy and what agents may never do. Three starter skills to copy. ([web page](https://prothro.site/ai/agents/))
- [Samples & Best Practices](https://prothro.site/ai/examples.md): A sample rules page, three chains traced from department to trigger, and the ten-minute voice interview for writing a new procedure. ([web page](https://prothro.site/ai/examples/))
