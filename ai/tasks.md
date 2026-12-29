# Projects, Tasks & Meetings

> **Part of the setup described at <https://prothro.site/ai/index.md>.** The other pages: [Onboarding](https://prothro.site/ai/onboarding.md) · [Overview of the model](https://prothro.site/ai/model.md) · [Setup guide](https://prothro.site/ai/setup.md) · [Agent guide and starter skills](https://prothro.site/ai/agents.md) · [Sample policies and worked examples](https://prothro.site/ai/examples.md) · [Best practices, AI tools and costs](https://prothro.site/ai/practices.md).
>
> The last line of this file reads "End of tasks.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.
>
> Load this page when the owner says something like "let's add task management" or "let's set up a team workspace". Finish [onboarding](https://prothro.site/ai/onboarding.md) first. Create or change nothing until the owner says yes.

Last reviewed: December 28, 2026

This page is the on-demand playbook for projects, tasks, and meetings. It is written for an owner or helper, and for the AI they ask to add this layer. Names and examples are generic. Replace them with the owner's own.

**Start small.** If you are helping a team that already keeps separate to-do lists, work incrementally. Keep the existing lists untouched at first. Align on one shared Tasks list and one status set as the first step. Add Projects, Meetings, templates, and HQ governance only when the team is ready.

The core brain can live in Notion, Google Drive, or another shared workspace that both people and AI can read and edit. In Google Drive, Projects, Tasks and Meetings are three tabs in one Sheet. Each task row holds the ID of its project and, when relevant, its meeting, and each meeting row links to a Doc with its notes or transcript. See [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md). Passages below that name Notion describe Notion specifically.

## One connected brain

Keep one connected brain, not isolated departmental sites. Three connected core work databases create a durable knowledge graph:

- **Projects** hold meaningful outcomes.
- **Tasks** hold discrete units of action.
- **Meetings** connect conversation to action.

Together they answer: Which work came out of this meeting? Which tasks move this project forward? What decisions shaped this outcome? What work is active for a team?

If the owner already has a task list or project list that does its job, keep it and relate it. Don't create a second copy.

When the owner adds Projects, Tasks, or Meetings, check whether a recurring audit would now help, using [When to add a recurring audit](https://prothro.site/ai/onboarding.md#when-to-add-a-recurring-audit).

## Projects

A project is a meaningful outcome with an owner and a lifecycle status. It is larger than a single task, and smaller than a department.

Useful starting fields:

- **Name**
- **Owner**
- **Status**
- **Start and end dates**
- **Related tasks**
- **Flexible tags**

Optional department-facing metadata such as `Visibility` or `Relevant to` can come later, once filtered views need it. Those tags make views cleaner. They are not an access-control boundary.

### Default project template

Give every project a lightweight default template:

- A concise **Description**: the outcome, why it matters, and the constraints.
- In Notion, an embedded **filtered board view of the single shared Tasks database**, filtered to the current project and grouped by task status. In Google Drive, a filter view of the Tasks tab, or the AI gathers the project's tasks by ID.

That gives every project an execution view without creating a separate task database.

## Tasks

A task is a discrete unit of action.

Useful starting fields:

- **Name**
- **Assignee**
- **Status**
- **Related project**
- **Related meeting**, when the work came out of a conversation
- **Flexible tags**

Add dates only when they drive real behavior. Avoid overlapping concepts such as due date, do date, target date, sprint date, and quarter unless the distinction is clear and consistently maintained.

## Meetings

A meeting record connects conversation to action.

Useful starting fields:

- **Name**
- **Event time**
- **Attendees**
- **Meeting type or tag**
- **Related tasks**
- **Notes, summary, or transcript** in the page body in Notion, or in a linked Doc in Google Drive

Recurring meeting templates give consistency without forcing one rigid format. The calendar still holds when the event happens. The meeting record holds what was decided and what work came out of it.

## Schema conservatism

Before adding any property, pass a 4-question bar:

1. Does it support a recurring decision or workflow?
2. Is its meaning distinct from an existing field?
3. Will a clear owner maintain it?
4. Is the value better represented by sorting, a view, a relation, or page content?

Bias toward fewer structured fields and richer notes in the page or linked Doc. Use open-ended tags for discovery without schema churn.

Scrutinize Priority fields. Ordering of work is often the most honest priority. A priority label becomes a conflicting queue unless it changes a real decision.

### Universal lifecycle statuses

Use one set of statuses for the whole brain. Don't invent competing per-department vocabularies.

**Projects:** `New`, `Ready`, `In progress`, `Paused`, `Done`, `Cancelled`.

**Tasks:** `New`, `Backlog`, `Ready`, `In progress`, `In review`, `Blocked`, `Done`, `Archived`.

An existing task list keeps its own statuses. A solo or starter list can use a 3-state subset: `Not started`, `In progress`, `Done`. Growing teams adopt the full lifecycle set above.

Once the schema is stable, **lock the database** so contributors can add and update records without casually altering properties, views, filters, or sorts. In Notion, that is the Lock database feature. In another tool, use whatever equivalent keeps the structure from drifting. In Google Drive, record the tabs and columns on the About tab and change them only with the owner's approval; protected ranges can warn before someone edits the structure. Unlock only for intentional schema changes.

## Team governance

These rules matter most for organizations and growing teams. A household or solo owner can skip them until more than one person shares the brain.

### Durable org ownership

Keep ownership with the organization, not with one person's personal login.

- Use a durable admin identity such as `it.root@organization.com`.
- Protect it with strong authentication, a password manager, and a backup owner.
- Verify the domain and control the invite link.
- Separate admin ownership from content authorship. People can write pages without owning the workspace.

### One shared HQ

Make **one shared HQ** the default home, for example `Company Name HQ`. Separate spaces are the exception. Use them only when information genuinely requires narrower access, such as HR or people, legal, finance, or security. Don't split spaces just to make navigation feel tidy. Avoid intricate page-by-page permissions.

### Department landing pages without silos

Give each department a landing page inside HQ that answers:

- What it owns
- What it is working on now
- How others engage with it
- Where its deeper wiki lives

Use filtered views of the single shared Projects, Tasks, and Meetings databases. Don't duplicate those databases per department. In Google Drive, each department's home Doc links to the shared Sheet, and a Department column on each row lets you filter it.

### Visibility is UX, not security

A `Visibility` or `Relevant to` tag makes filtered views cleaner. It never becomes an access-control boundary. Sensitive material belongs in a genuinely restricted space.

### Expand only after the foundation is routine

Add CRM, OKRs, KPIs, leadership artifacts, or hiring and onboarding workflows only with a clear owner, a repeated use case, and a connection back to the core model.

## AI retrieval and synthesis first

AI creates the most value once information is findable and connected. Start by using **whatever AI you already connect** — Notion AI, Claude, ChatGPT, Grok, or another assistant — for:

- Retrieval
- Summarizing activity
- Synthesizing across projects, tasks, and meetings
- Meeting prep that combines prior decisions, open work, and recent discussion into a briefing
- Lightweight automated meeting capture that preserves decisions and surfaces follow-up tasks

Build confidence in search, synthesis, and curation before adding autonomous agents or external orchestration. When you do integrate external agents, use scoped credentials, stable boundaries, and reviewable outputs. Standing operating policies live on the [agent guide](https://prothro.site/ai/agents.md).

## Common failure modes

Watch for these patterns, and don't build them on purpose:

- A separate teamspace or site per department, which creates silos
- Complex page-by-page permissions everywhere
- Too many properties
- Duplicate date or priority concepts
- A separate task or project database per team
- Visibility used as security
- Automation before conventions
- AI before information hygiene

## Practical maturity path

Expand only when the current stage is routine.

| Stage | Focus | Evidence of readiness to expand |
| --- | --- | --- |
| **Foundation** | One shared home; the three connected databases; universal statuses; a default project template | People can find active work, owners, and meeting follow-ups without asking around |
| **Operating rhythm** | Recurring meetings, weekly review of open tasks, and a habit of writing decisions down | Follow-ups from meetings land as tasks, and stale work is visible |
| **Curation** | Tags, filtered views, locked schema, and regular cleanup of duplicates and abandoned records | Search and synthesis return trustworthy answers; the schema rarely changes |
| **Business systems** | CRM, OKRs, KPIs, hiring, or other systems with a clear owner and a link back to projects and tasks | The core model is routine, and the new system has a named owner and a repeated use case |
| **Intelligent workflows** | AI retrieval, meeting prep, capture, and later scoped agents | Information hygiene is solid; agent outputs are reviewable; credentials are scoped |

Load the [setup guide](https://prothro.site/ai/setup.md) only when you are ready to build or audit the full Notion schemas, or [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md) when you are building in Google Drive. Until then, keep this layer as small as the owner's current stage.

*End of tasks.md.*
