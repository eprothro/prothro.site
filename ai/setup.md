# Operating Model setup guide

> **Part of the setup described at <https://prothro.site/ai/index.md>.** The other pages: [Overview of the model](https://prothro.site/ai/model.md) · [Agent guide and starter skills](https://prothro.site/ai/agents.md) · [Samples and best practices](https://prothro.site/ai/examples.md).
>
> The last line of this file reads "End of setup.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.
>
> **Before you build anything,** follow [Start here](https://prothro.site/ai/setup.md#start-here-assess-first-then-take-one-small-step): look at what the owner has, report what fits, and agree on one small first step. This applies to a fresh start and to an existing workspace.
>
> Copy this page into the owner's Notion only when the setup guide calls for it. When you do, title it "Operating Model setup guide", leave out this note and the last line, and point its links at the owner's own copies of the pages.

Last reviewed: December 26, 2026

This page is the reference for setting up the operating model described on [Operating Model](https://prothro.site/ai/model.md), and for auditing or normalizing a workspace that already uses it. It is written for the AI agent doing that work and for anyone who wants the full specification. Read [Operating Model agent guide](https://prothro.site/ai/agents.md) first; everything here builds on it. Names, options and examples on this page are illustrative; replace them with the owner's own.

## Start here: assess first, then take one small step

Help the owner adapt this operating model to their actual life or business. Do not build a template for its own sake.

Start by learning what they are running, what tools and AI apps they already use, and where they keep re-explaining themselves or dropping balls. If you can see any of their existing workspace or files, inspect them first without changing anything.

Align with them on the right starting flavor for their situation (for example, $0 in Google Drive, Notion Free, or expanding an existing Notion setup and AI agents), what should stay untouched, and one small, high-value first step to prove out today. Stay in plain English, and do not create or change anything until they say yes.

This section decides how much of the rest of this page to use, and when. It applies whether the owner is starting fresh or already has a Notion workspace, other tools, automations or agents. The schemas and numbered steps further down describe the complete setup. Don't run them from top to bottom. Use only the parts that the step the owner has approved needs. If a later step seems to ask for more than that, this section and the [setup guardrails](#guardrails) win.

The order is always the same: look, compare, report, agree on one small step, build only that, then try it.

### Look, without changing anything

Until the owner approves a first step, only read. Create, edit, rename, move and tag nothing, and don't make a test page to check your access.

- **Check your access.** Say what you can reach. Many Notion connections see only the pages that were shared with them, so if you can't find something, say "I can't see it", not "you don't have it". Check from your tool's own description or settings whether you can write, or ask the owner.
- **Skim the workspace.** List the top-level pages and the databases. For the databases that matter, read the properties and a few rows. You don't need to read every page.
- **List what runs today.** Ask about other tools, spreadsheets and paper, and about every agent, saved project, automation and scheduled job. Step 1b shows where each one belongs in the model. For now, list them in your assessment, not in Notion.
- **Interview the owner,** one question at a time, by voice if you can and by text if not. Start with "Which recurring job do you most wish would just get handled?" Then ask how that job went last time, who is involved, where its facts live, what goes wrong, and what must never happen without the owner's approval. Skip anything you have already seen. Five to eight questions are usually enough for a first step. This short interview comes first. The longer one in Step 2 is for a bigger build, and the [voice interview](https://prothro.site/ai/examples.md#interview-the-owner-by-voice-before-writing-a-role-or-procedure) is for writing up one job in detail.
- **If you can't open the owner's Notion,** say so, and work from what the owner tells you, pastes or shows you in screenshots. You can still give the assessment, and write the first page as text for the owner to paste in. If the owner has no Notion account yet, the page can sit in any document they already use until they create one. They can also [start at $0 in Google Drive](https://prothro.site/ai/examples.md#what-it-costs-and-how-to-start-for-0), with organized folders, separate Sheets for each database area, and Docs, and migrate to Notion later.

If you come across a serious risk, such as a password on a Notion page, private information on a public page, or an agent that can send messages or spend money without anyone's approval, report it as soon as you see it, even partway through the interview, and repeat it above the assessment. Name the place, and never repeat the secret. Let the owner decide what to do.

### Compare what exists with the model

Judge each thing by the job it does, not by its name or how tidy it is. Something with a different name that already does its job fits.

| What the owner may have | What it is in the model | What to do with it now |
| --- | --- | --- |
| A page for an area, client group or topic | A department page | Keep it as it is. Put new pages under it. |
| A list or database of clients, projects, vehicles or documents | An entity database | Keep its name, properties and rows. Suggest a new property only when a job needs it. |
| A to-do list or task database | Tasks | Keep using it. Don't create a second one. |
| A contacts or team list | People | Keep using it if it lists the people who do the work. If it's mostly outside companies, or has columns for something else, leave it alone, and start a short People list only when a later step needs one. |
| A checklist, how-to or saved process | A procedure | Keep the text. It's the best starting point for the first step. |
| A calendar, accounting app, job-management tool or working spreadsheet | A system that is already the record | Leave it alone and link to it. Don't copy its data into Notion. |
| An AI assistant, saved project, custom assistant or bot | An agent holding a position | Leave it running. Note what it does and what it can reach. |
| An automation or scheduled job | A trigger that starts a procedure | Leave it running. Note when it runs and what it does. |
| A prompt or instruction file | A procedure, or a skill if two or more procedures use it | Leave it in place. Don't rewrite it until a Notion page holds everything it says and the owner approves. |
| Nothing written down yet | A fresh start | That's fine. The interview is the starting point. |

A difference from the model is a gap only if it causes a problem the owner recognizes: work gets forgotten, the owner keeps explaining the same thing, only one person knows how something is done, nobody is sure who approves, or an agent acts without clear limits. A missing database is not a gap by itself.

### Report in plain English

Give the owner a short assessment that fits on about one screen. Use the owner's own words for things, and leave out the model's terms (position, role, trigger, registry). Don't score or grade the workspace. Use these five parts:

1. **What you already have that fits,** and what you will leave exactly as it is.
2. **The one or two gaps that matter most,** each with the everyday problem it causes.
3. **What not to build yet,** and what would make it worth building later.
4. **The first step you recommend:** the job, exactly what you would create and where, anything of the owner's that would change, and how to undo it.
5. **One yes-or-no question** asking for approval of that step.

If the current setup already works, say so. "You don't need to change anything" is a good result. After the owner answers, offer to save the assessment as a page of its own, so that the next conversation can start from it instead of from nothing.

Here is an invented example, for a two-person landscaping company with a messy Notion and one email bot:

> **What already fits.** Your Clients database and your task list both do their jobs, and your invoicing app is the right place for payments. I'd leave all three exactly as they are, and leave your email sorter running.
>
> **The gaps that matter most.** First, following up on quotes lives in your head, and you told me two slipped last month. Second, nothing says what the email sorter is allowed to do, so neither of you can check it.
>
> **What not to build yet.** A full org chart, a set of shared instructions or any schedules. They become useful once two or three jobs are written down.
>
> **The first step.** I'd add one page, "Follow up on quotes", under your Sales page, describing how you do it today. When you ask me to, I'd read the Clients list and draft the follow-ups for you to send. Nothing you have now would change. To undo it, move that one page to the trash.
>
> **Shall I create that page?**

### Pick the smallest useful step

A good first job comes around often, bothers the owner, is easy to check, and can end in a draft or a list. It uses only tools you can already reach. Don't start with a job that moves money, sends messages on its own or would do real harm if it went wrong.

Recommend the smallest size that does the job. For most owners that is one page.

| Size | What you create | When it fits |
| --- | --- | --- |
| **One page** | One procedure page for one job, under a page the owner already uses, or on its own if there is none. If the owner already has a rough page for that job, fill that one in. No databases. | The first step for almost everyone, with or without an existing setup |
| **One chain** | The five core databases (Departments, Positions, Roles, Responsibilities and Procedures) with only the rows this work needs. Reuse the owner's People list, or create one if there is none. Add Systems, Agents and Triggers when an agent performs the procedure. | Two or three jobs are written down, or more than one person or agent shares the work |
| **Full setup** | Everything on this page, in the order of Steps 1 to 11 | The owner asks for the whole structure up front, or has grown into it |

For the one-page size, use this outline. It keeps the outcome, the steps and the timing apart, so each line can become its own record later. At this size it replaces the page layout described in the agent guide. If the facts the job needs aren't written down anywhere yet, such as a list of expiration dates, put them in a short table at the bottom of the page. The table can become a database later.

```markdown
# [Name of the job]

- Area: [the part of the household or business it belongs to]
- Outcome: [what done looks like, and why it matters]
- Done by: [a person, or the AI assistant reporting to a named person]
- Starts when: [on request, at first]
- Uses: [the lists, pages and tools it needs, with links]
- What the AI may do: [nothing yet, or prepare drafts for approval]
- Rules for the AI: [link to the Operating Model agent guide]
- Last reviewed: [date]

## Steps

1. [How it is done today, in the owner's words]

## Guardrails

- [What must never happen, and what always needs approval]
```

At this size, don't copy the three Operating Model pages into Notion or install the starter skills yet. Follow the agent guide yourself while you work, and link to it from the page: [Operating Model agent guide](https://prothro.site/ai/agents.md). Copy the pages in (Step 3) when the owner moves to one chain.

### Build only what was approved

- **A yes covers what you listed, and nothing else.** If you find that you need another page, property or database, stop and ask.
- **Add beside, don't change.** Put new pages next to the owner's own. Don't rename, move, merge, reformat or overwrite anything that was there before you, unless the owner said yes to that exact change.
- **Name side effects before you act.** A two-way relation to a database the owner already has, such as People or Tasks, also adds a property to that database. List it in the plan.
- **Settle name clashes in the plan.** Search for the name before you propose it. If the owner already has a rough page for the same job, recommend filling it in: say what you would add, keep the words that still hold, point out any that no longer match what the owner told you, and explain that Notion's page history can undo it. If the owner prefers, use a new page with a different name. Never create a second page or database with the same name.
- **Say who can see it.** If more than one person needs the page, say so in the plan. The owner shares it, or asks you to.
- **Say what you made.** When you finish, read the result back and give the owner a link to each thing you created, so that it's easy to undo. The owner can move those items to the trash, or ask you to.

At the one-page and one-chain sizes, check the quality bar in Step 11 only for the things you created. Don't create anything just to pass a check.

### Try it, then decide what's next

Do the job once with the owner watching, fix the page where it was wrong, and use it for real a few times. Then offer one next step, and only one. The usual order is:

1. Let the AI prepare one step of the job as a draft, if it doesn't already.
2. Write down a second job the same way.
3. Move the written jobs into one chain.
4. Add a schedule, once the owner trusts the drafts.
5. Bring an existing agent or automation into the model, one at a time (Step 1b).

This order is a guide. If the owner asks for something further along, offer that instead. After each step, ask whether to keep going, adjust or stop. Stopping is fine, because each step is useful by itself.

### Move from one page to one chain

When the owner agrees to this step, tell them everything it adds, including any property it adds to a database they already have. Then:

1. **Choose the home page.** Use the page the owner opens most as the home page, even if an older one is called Home. Link to area pages that live elsewhere. Don't move them.
2. **Copy in the three Operating Model pages** (Step 3), and add a short map to the home page (Step 9). Add a page for the owner's own rules (Step 10) if they have any.
3. **Create the core databases** (Step 5), with a People list if there isn't one to reuse, and Systems, Agents and Triggers if an agent does any of the work (Step 7). Relate the owner's task list to them only if an agent will add tasks to it.
4. **Turn each page into records:**

| Line on the page | Where it goes |
| --- | --- |
| Area | A department |
| Outcome | A responsibility, with why it matters and what done looks like |
| Done by | A position, its role, and the person or agent who holds it |
| Starts when | A trigger |
| Uses | Systems for the tools. Link to Notion pages and lists from the procedure's steps. |
| What the AI may do | The procedure's Autonomy |
| Steps and Guardrails | The procedure page, in the layout the agent guide describes |
| A table of facts, if there is one | An entity database under its area page (Step 4) |

5. **Retire the old page.** Check that the new records say everything the page said, and then ask the owner whether to move the page to the trash. The old page and the new procedure can share a name until then.

Four points often come up here:

- **One assistant doing several jobs.** If the jobs answer to the same person, give the assistant one position with a role for each area, and split it later. If they answer to different people, create a position for each. Link the assistant to one of them, leave the others vacant, and note in each trigger's Current implementation that the everyday assistant does the work on request. List every system those jobs need on the assistant's Agent page. When one of the jobs starts to run on a schedule, give it an agent of its own.
- **Who is accountable.** Give the role and the procedure's Performed by the same position where you can. A procedure's accountable position is read from Performed by, and a responsibility's from its role, so if the two differ, check that both lead to the same person.
- **An approver who isn't an owner.** If someone else, such as an office manager, will approve this work, get the owner's yes to that once and write it on the owner's rules page.
- **Which systems to list.** Listing Notion itself is optional. A tool that only a person uses, such as the owner's phone, belongs in the steps and not in Depends on.

### Notion details that cause trouble

These apply to most ways an AI connects to Notion. Your own tool's instructions come first where they differ.

- **Relations are often one-way unless you ask.** Choose the two-way (dual) option, create the relation once from the side named in the schema, then rename the reverse property. If you create it from both sides, you get two unconnected pairs.
- **Create both databases before you relate them,** and make sure your connection can see both. For a relation from a database to itself, such as Reports to, create the database first and add the relation afterward.
- **Changing a select property can delete its options.** When you set the options, any that you leave out may be removed. Read the current options first, and send them all back along with the new one.
- **Replacing a page's content can delete the pages and databases inside it.** Insert or edit the specific text instead.
- **Pages and databases created without a parent may be private to one person.** Choose the parent on purpose, and tell the owner where things landed. If you can't create something at the top level, create it under the home page and tell the owner that they can drag it.
- **Look before you retry.** If a create request fails or times out, search for the item first, because it may exist already.
- **Long pages may need several requests.** Copy them in parts, then read the page back and compare it with the original. When you copy the three Operating Model pages, create all three first and then point their links at each other.
- **A formula may not be able to read its own column on another row.** Accountable position needs that, so it often has to be left out. See "Derived values are best-effort" under [Starting schemas](#starting-schemas).

## The concepts

| **Concept** | **What it is** | **One-line test** |
| --- | --- | --- |
| **Department** | A part of the organization that groups related roles and is headed by a position. | If the organization were fully staffed, would this area have its own head? |
| **Position** | A seat in the org chart, held by one person or one agent, or vacant. | Could you hand this seat to someone else without changing what the seat is for? |
| **Role** | A tool-agnostic job description that belongs to one position and one department. | Could you write a job posting for it without naming a tool? |
| **Responsibility** | One outcome a role owns, with why it matters and what done looks like. | Is it an outcome someone would notice was missing, rather than a task or a behavior? |
| **Procedure** | The steps by which a responsibility gets done, performed by one position. | Could a different agent or person follow the steps cold and get the same result? |
| **Trigger** | The replaceable "when" that starts a procedure: a schedule, an arriving email, a request or another event. | Could you change when or how it fires without rewriting the procedure's steps? |
| **Skill** | Reusable know-how used by two or more procedures; otherwise it belongs in the procedure or on the role page. | Is it used by at least two procedures? |
| **System** | A tool or service that procedures depend on and agents can reach. | Would losing access to it stop a procedure? |
| **Agent** | An AI front end (a saved project, a custom assistant or a bot) with a standing instruction that points to the Notion pages, holding one position. | Is it a running front end that someone could message or schedule? |

**How they connect.** Every seat in the org chart is a position, held by one person or one agent. A position's roles are its job description. A platform's own "skills" are usually instruction files; they are pointers to a procedure page, or to a Skill record when two or more procedures share the text. A role belongs to one department and owns responsibilities (outcomes). A responsibility is delivered by procedures; each procedure is performed by a position, depends on systems and is started by triggers. In short: Position → Role → Responsibility → Procedure → Trigger, with Department grouping the roles. Every link runs both ways, so a position's page and an agent's page roll up everything they handle without a second list kept by hand.

## Positions, agents and accountability

**Who holds a position.** Each position is held by exactly one person (**Held by**) or exactly one agent (**Held by (agent)**), never both, or it is vacant. A person may hold several positions; if you work alone, you hold every person-held position. Numbered seats (for example, "Estimator 1" and "Estimator 2") are useful once more than one person does the same job, so that a seat can be vacant or change holders without renaming.

**Agents hold positions.** Each agent holds one position, and its roles, procedures and triggers come from that position. An agent's standing instruction is a pointer, for example: "Before working in my Notion, read Operating Model agent guide and my home page, then fetch the procedure page for the task and follow it." Until a dedicated front end exists, the assistant the owner talks to can perform a procedure on request, acting in that position. Narrow positions are the target. A broad position with roles in several departments is allowed while an existing setup is being normalized, and it is split when one part of its instructions crowds out another. The reporting chain of every agent position and external position ends at an internal position held by a person. An agent that coordinates other agents holds its own position, and its routing rules are one procedure of its own.

**External positions.** A position's **Type** is Internal, or External for an outside party that performs a step in one of the organization's procedures (for example, a bookkeeper or an accountant). Clients, subcontractors and vendors that are only tracked are entities (People or Companies records), not positions. An external position is held by a People record and reports to an internal position.

**Accountability is derived, never typed.** Each position has an **Accountable position**: itself, when a person holds it and its Type is Internal; otherwise the accountable position of the position it reports to. It therefore always resolves to a person-held position inside the organization. Roles, responsibilities and procedures read their accountable position from that chain. When two positions share an outcome, one owns the responsibility and the other is recorded as Informed on its procedures.

**Who does the work (RACI).** The model uses no RACI letters, but its properties carry the same meanings. **Responsible** is the position that performs the procedure (Performed by). **Accountable** is the one person-held position that answers for the outcome (the derived Accountable position). **Consulted** is a position whose input a procedure needs before it acts (Consulted). **Informed** is a position that is told the result (Informed). Add Consulted and Informed only where a procedure clearly uses them, and refer to them in its steps.

**Systems and access.** Each procedure lists the systems it **Depends on**, and each agent lists the systems it **Has access to**. The agent that holds a procedure's Performed by position needs access to every system the procedure depends on.

## The databases

The nine registry databases sit at the top level of the workspace. Entity databases, including People, Meetings (where meetings are recorded or noted) and, in a business, Companies, are full-page databases under the department page they belong to.

- **Departments:** the parts of the organization, each with a one-line purpose, a Head (a position) and a link to its department page.
- **Positions:** the org chart, one row per seat.
- **Agents:** one page per deployed agent: its position, platform, status, the systems it has access to, and its actual access where its front end can't narrow it. Its page body may also hold a **Front-end setup** section (see below).
- **Roles:** tool-agnostic job descriptions, each belonging to one position and one department.
- **Responsibilities:** one outcome each, owned by one role. The page body says why it matters and what done looks like, without naming tools.
- **Procedures:** how a responsibility gets done. The page body holds the procedure's own steps.
- **Triggers:** the replaceable "when". **Type** is Schedule, Email on arrival, On request or Other event. **Schedule or event** says exactly when, without naming a front end. **Current implementation** records how the trigger runs on its platform: the feature that runs it, its name and its id. An On request trigger needs no automation platform: the owner simply asks.
- **Skills:** reusable know-how used by two or more procedures. The canonical text lives in Notion, and each front-end copy is a pointer.
- **Systems:** the tools and services that procedures depend on, each with an Access method (Connector, Browser, API or Manual), a status and notes. Examples are email, the calendar, the cloud drive, accounting software and a meeting recorder or notes tool.

### Starting schemas

These are compact starting schemas to adapt, and the select options shown are examples. Every relation is two-way: "creates" marks the side on which you create it, and "automatic" marks the reverse property that appears on the other side. Every database has a Name (title) property, and every registry database has Status (a select with the options Planned, Active, Paused and Retired, unless noted) and Last reviewed (a date). Entity databases, People and Tasks keep their own properties.

| Database | Key properties | Relations it creates, and derived properties | Reverse properties that appear automatically |
| --- | --- | --- | --- |
| People | None (the person's name is the title) | None | Positions (from Positions.Held by) |
| Departments | Purpose (text); Department page (URL, a link to the department's page in the navigation) | None | Head (from Positions.Heads); Roles (from Roles.Department) |
| Positions | Type (select: Internal, External); Description (text) | Creates: Held by (to People); Reports to (to Positions); Heads (to Departments). Derived: Accountable position (formula: the position itself when a person holds it and its Type is Internal; otherwise the Accountable position of the position it reports to) | Direct reports; Held by (agent) (from Agents.Position); Roles (from Roles.Position); Procedures performed, Consulted on and Informed of (from Procedures) |
| Agents | Platform (select); Notes (text, including its actual access where its front end can't narrow it) | Creates: Position (to Positions); Has access to (to Systems). Derived: Accountable position, Roles, Procedures and Triggers (rollups through Position) | None |
| Roles | None beyond the common properties | Creates: Position (to Positions); Department (to Departments). Derived: Accountable position | Responsibilities (from Responsibilities.Role) |
| Responsibilities | The Name is the outcome, written as a sentence; the page body holds "Why it matters" and "Done looks like" | Creates: Role (to Roles). Derived: Accountable position | Procedures (from Procedures.Fulfills) |
| Systems | Access method (select: Connector, Browser, API, Manual); Notes (text); Status adds the option Broken | None | Used by procedures (from Procedures.Depends on); Agents with access (from Agents.Has access to) |
| Procedures | Autonomy (select: Draft for approval, Act then inform, Read only); the page body holds Purpose, Systems of record, numbered Procedure steps and Guardrails | Creates: Fulfills (to Responsibilities); Performed by (to Positions); Depends on (to Systems); and, once a procedure needs them, Consulted and Informed (to Positions). Derived: Accountable position; Performing agent | Skills used (from Skills.Used by procedures); Triggers (from Triggers.Starts) |
| Triggers | Type (select: Schedule, Email on arrival, On request, Other event); Schedule or event (text); Current implementation (text); Status adds the option Broken | Creates: Starts (to Procedures). Derived: Performing agent and Systems touched (rollups through Starts) | None |
| Skills | When to use (text); Canonical text (URL); Implementations (text); Status is a select with the options Draft, Active and Retired | Creates: Used by procedures (to Procedures). Derived: Performing agents (rollup through Used by procedures) | None |
| Tasks (the workspace's existing database, or a new one at the top level if there is none) | Keep the existing properties; a new database has Name, Status (Not started, In progress, Done) and Due date | Creates: a relation to Agents or to Positions (for example, Raised by agent) and, in a project-based business, a relation to Jobs | A reverse on Agents or Positions, and on Jobs |

**Derived values are best-effort.** A formula can read a property of a related page directly (for example, prop("Reports to").map(current.prop("Name"))), so most derived values need no helper rollup. If Notion does not let a formula read a value that passes through two relations, add a helper rollup or formula on the database in between. If a formula can't be built or fails (for example, because it refers back to itself), leave the property out and have the agent follow the chain by reading Reports to, Position and Performed by. Record that choice on the workspace's own rules page.

**Agent page: Front-end setup.** An Agent page may hold a **Front-end setup** section in its body. Like a Trigger's Current implementation, it records how the agent is wired on its front end, described as the capabilities the agent needs rather than the settings of one platform: the channels through which the owner reaches it (such as texting or chat), its placement (such as pinned, or the default front door for everyday asks), and how it delegates or routes work to and from other agents. If the owner moves to a new front end, the new AI reads this section to know which capabilities to recreate, while procedures stay free of platform specifics.

### Meetings

Meetings is an entity database. Each page is one meeting, call or walkthrough. Place it under the department page that runs the work (for example, Construction for site walkthroughs). If meetings span departments, place it under the administration department page (Family, in a household), as with People.

| Property | Type and use |
| --- | --- |
| Name | Title. What the meeting was, for example "Kitchen walkthrough". |
| Date | Date. |
| Attendees | Relation to People. |
| Related to | Relations to the records the meeting concerns, such as a job, a company or a person. A meeting may relate to several. |
| Source | Select, for example Recorder, Meeting-notes tool, Notion meeting notes or Manual notes. |
| Calendar event | URL of the event on the calendar, if there is one. |
| Summary | Text. |
| Transcript | URL, or a child page of the meeting's page, depending on where the capture tool puts it. |
| Recording | URL of the audio or video in the file store, if kept. |
| Processing | Select: To process, Processed, Not needed. |

The page body holds the decisions and the action items. Each action item is a row in Tasks, related to the meeting and, in a project-based business, to the job; give Tasks a relation to Meetings (reverse: Tasks) for this. As an entity database, Meetings has no "Last reviewed".

Meeting records are Confidential (see the Data policy on [Operating Model agent guide](https://prothro.site/ai/agents.md)). Create the database in a teamspace that every owner can see and no one outside the organization can.

### Capturing and processing meetings

**Capture is a system.** Record the recorder or notes tool as a System (Access method: Connector, API or Manual). Choose the tool to suit the work: a pocket AI recorder for site walkthroughs; Notion's AI meeting notes; or a meeting-notes service such as Fireflies alongside Zoom, Microsoft Teams or Google Meet. These are examples, not requirements. Automation comes in degrees, and one procedure serves all of them:

1. The owner adds a transcript or notes to a Meetings page by hand.
2. The tool creates the notes in Notion itself. For example, Notion's meeting notes create a page; when it sits in the Meetings database, it is the meeting's record.
3. A service sends each new transcript to an automation that creates the meeting's record.

**Processing is a procedure.** A procedure such as "Process a meeting" is performed by a position (for example, a meeting-notes position held by an agent), with the default Autonomy, Draft for approval. Its trigger is Other event ("a new transcript arrives") or On request. The steps, summarized: (1) find or create the meeting's record, and set its date, source and attendees, using the calendar event if there is one; (2) link it to the job, client or person it concerns; (3) write the summary and list the decisions; (4) propose a Task for each action item, and propose updates to records, such as a punch list on the job's page or a draft change order; (5) draft a follow-up message to the attendees; (6) mark the record Processed and report to the owner. Guardrails: follow the data policy; send nothing without approval.

**Search.** Keep the summary, decisions and key facts on the meeting's page so that they are found with the rest of the workspace. Where the capture tool can export the full text, keep the transcript as a child page of the meeting's page, so that later questions can be answered from it.

**Consent.** See the recording-consent note in the Data policy on [Operating Model agent guide](https://prothro.site/ai/agents.md).

### The calendar

The calendar is a System with the Access method Connector (or Manual). It is not a database in Notion, and its events are not copied into Notion. Each fact has one source of truth:

| Fact | Source of truth |
| --- | --- |
| When and where a scheduled event happens, who is invited, and whether it is cancelled | The calendar |
| What the event is about, what was decided and what came of it | Notion: the job's, client's or person's page, or the Meetings record |
| A date that belongs to a record (an expiration, a renewal, a due date) | Notion: a property of the record, or the due date of a Task |
| A recurrence that starts a procedure | Notion: a Trigger of Type Schedule |

Link both ways where an event matters. The Notion record holds the event's URL in a Calendar event property, and the event's description holds the link to the record.

Agents read the calendar to check availability. They propose events for an owner to approve, unless a procedure allows them to create certain events itself. A typical case is a procedure that creates an event from a record's date, such as a renewal. When the copy and the source differ, the source in the table wins, and the other is corrected with approval.

## Design rules

- **Responsibilities and procedures are always separate records.** A responsibility says why it matters and what done looks like. A procedure says how it gets done and who performs it. The implementation hangs off the procedure through Triggers, Performed by and Depends on.
- **A separate policy page exists only** for department-wide policy or a detailed technical reference. Otherwise, steps live on the procedure page and shared policy on the role page.
- **Audits are ordinary procedures.** An organization that wants a regular check, for example that its records match what is actually deployed, writes it as a procedure with its own steps, performing position and trigger.
- **A role that spans two departments** is split into two roles, one in each department.
- **One automation per trigger, not per responsibility.** Bundle responsibilities into one automation when they share the same trigger or timing, read the same data, belong to the same role and report to the same person. Split them when they need different timing, touch different systems or permissions, need high accuracy or failure isolation (money, documents, outgoing messages), or when the combined instructions get long enough that one part crowds out another.

## Setting up the model

This section is for an AI agent with access to the owner's Notion workspace that has been asked to set up this model. Read all of it before building anything.

### Guardrails

These override the steps below whenever the two conflict.

- Survey the owner's existing workspace first. Treat this model as a reference, not a template to impose.
- Reuse existing databases (for example, an existing Tasks or People database) instead of creating parallel ones, and map this model's concepts onto what the owner already has.
- Propose any restructuring, renaming, moving or removing of the owner's existing pages, databases or properties, and get the owner's explicit approval before doing it.
- Interview the owner in plain terms and build the structure from the answers. Never ask the owner to design the structure: propose records in batches by area, each with sensible defaults, and ask one yes-or-no question per batch.
- Build the smallest setup that does what the owner needs first: only the records that the first procedure touches. A household whose first step is a single check can start with one area, one entity database and one procedure.
- Use the model's words as they come up in the owner's own work, and define each in one plain sentence the first time. In a household, use lighter words where the owner prefers them (for example, "area" for department and "duties" for role).
- Document today's work before automating anything, and leave the owner's current way of working as it is unless the owner asks to change it.

### Before you start Phase A

Work through [Start here](#start-here-assess-first-then-take-one-small-step) and get the owner's yes to a specific first step. Then use only the steps below that this step needs:

- **One page:** none of the databases. Write the page and stop. The steps below are for later.
- **One chain:** the steps named under [Move from one page to one chain](#move-from-one-page-to-one-chain), creating only the pages, databases and rows that this work needs.
- **Full setup:** all of the steps, in order.

Steps 5 and 7 give the order for creating relations, and don't repeat every property. Take the full list of properties and options for each database from [Starting schemas](#starting-schemas).

Confirming write access in Step 1 means checking your tool's permissions or asking the owner, not creating a test page.

### Phase A: document how things work today

In Phase A the owner's own position performs every procedure. Nothing about how the work is done changes.

**Step 1. Read and survey.** The owner gives you all three Operating Model pages, as pages or as files. Read all three. Survey the owner's workspace and confirm that you have write access. Build the structure in the owner's own Notion workspace.

**Step 1b. If the owner already runs agents.** List every deployed agent, scheduled job, skill or instruction file and connected service on each platform the owner uses, and map each one:

| On the platform | In the model |
| --- | --- |
| An assistant or bot instance | Agent, holding a position |
| A scheduled job or event watcher | Trigger, with its platform name and id in Current implementation |
| The instructions a routine follows | A procedure page, or a Skill record if two or more procedures share them |
| A platform skill or instruction file | A pointer to a procedure page if one procedure uses it, or to a Skill record if two or more do |
| A connector or integration, a calendar or a meeting recorder | System |
| An orchestrator or dispatcher bot | Agent with its own position; its routing rules are one procedure |

Record everything at its current Status before changing anything. Where one agent does several kinds of work, record one position with several roles for now, and propose splits using the automation rule above. Once a procedure page holds everything the old instructions said and the owner approves, rewrite that front end's instruction file as a pointer: "Fetch the procedure page at \[link\] and follow it. Record changes in Notion first, then implement them." Do this one routine at a time, and check its next run before the next. Where an existing routine conflicts with a default in the agent guide (for example, a routine that labels email), record the owner's choice on the workspace's own rules page rather than breaking the routine.

**Step 2. Interview the owner about today.** Ask, one topic at a time and by voice if the owner prefers:

1. Who the owners are, and what each owner's position should be called (recommended: "Owner", or "Owner 1" and "Owner 2" when there are two).
2. The main areas of the business or household. Propose departments from the answers.
3. The things the owner looks up or tracks in each area (for example, in a business: projects, clients, subcontractors and permits; in a household: documents, vehicles, homes, accounts and activities). Ask also about meetings or walkthroughs the owner records or takes notes on. Propose an entity database for each kind of thing that the owner works with as a list.
4. Two or three procedures as they actually run today, including paper and spreadsheets.
5. The judgment behind decisions, not only the facts: why the owner picks one subcontractor over another, what makes a client or vendor difficult, what the owner always checks (in a household, which provider the family trusts and why). Record that judgment on the relevant entity page or procedure page, and treat it as Confidential (see the Data policy on [Operating Model agent guide](https://prothro.site/ai/agents.md)).
6. Which apps are already the record for something (in a business, accounting or job management; in a household, a bank or a school portal), which calendar the owner uses, whether the owner already records meetings and with what, where files live, and where Secret data lives.

**Step 3. Create the pages.** Use the workspace's existing home page, or create one. Create the three Operating Model pages under the home page with their full text, word for word and including the tables, so that later agents can read them. Don't summarize them. If you can't copy a page exactly, tell the owner. Create or reuse a page for each department, directly under the home page. If the owner has rules that apply only to their own workspace, put them on a page of their own and link it from the home page.

**Step 4. Build the entity databases.** Create each entity database the owner uses most as a full-page database under its department page, and fill in what is current. Create People as a full-page database under the administration department page (Family, in a household), or reuse the existing one.

**Step 5. Build the registry core and write down today's procedures.** Create these registry databases at the top level of the workspace. Each relation is created once, on the side named below, as a two-way relation; the reverse property then appears automatically on the other database, and you rename it to the name given.

1. **Departments.** Plain properties only.
2. **Positions.** Create Reports to (to Positions itself; reverse: Direct reports), Held by (to People; reverse on People: Positions) and Heads (to Departments; reverse on Departments: Head). Add Type (select: Internal, External).
3. **Roles.** Create Position (to Positions; reverse: Roles) and Department (to Departments; reverse: Roles).
4. **Responsibilities.** Create Role (to Roles; reverse: Responsibilities).
5. **Procedures.** Create Fulfills (to Responsibilities; reverse: Procedures) and Performed by (to Positions; reverse: Procedures performed). Add Autonomy (select: Draft for approval, Act then inform, Read only). Create Consulted (to Positions; reverse: Consulted on) and Informed (to Positions; reverse: Informed of) only when a procedure needs them.
6. **Accountable position,** last, on Positions and then on Roles, Responsibilities and Procedures (derived values are best-effort; see the starting schemas).

Then seed the records: the owners' positions, the departments, and, for each procedure from Step 2, a role, a responsibility and the procedure itself, with the owner's position as Performed by. Leave Autonomy blank while the owner's position performs the procedure. Fill in Status and Last reviewed on every row.

### Phase B: bring in one or two agent steps

**Step 6. Pick the agent steps.** Propose one or two steps in today's procedures that an agent could take, each as a draft the owner approves. Ask, leading each question with your recommendation:

1. Which step should the agent take first? From the answer, draft the role, responsibility, procedure steps, trigger and systems, and show them back as one yes-or-no question.
2. Which front end does it, and in which position? Recommended: start with the assistant the owner is talking to, performing the procedure on request and acting in a new position that reports to the owner's position. Set up a dedicated front end (a saved project, a custom assistant or a bot with the standing instruction) once the owner wants the agent to run on its own or to hold the position for good. Don't let one general-purpose assistant stand in for several narrow positions as the setup grows. Once the owner has several specialist agents, recommend an Executive Assistant as a single front door as an option: one generalist agent holds the owner's main everyday channel, handles quick asks itself and routes specialized work to the right specialist, while each specialist keeps its own narrow position.
3. How far may the agent go without asking? Recommended: Draft for approval.
4. When should it run? Recommended: On request at first, with a schedule only once the owner trusts the output.
5. Where should drafts land, and how will the owner approve them from a phone?

**Step 7. Add the agent-phase databases.** Create each at the top level of the workspace, in this order, with relations created once as in Step 5.

1. **Systems.** Add Access method (select: Connector, Browser, API, Manual) and Notes. Then add Depends on to Procedures (to Systems; reverse: Used by procedures).
2. **Agents.** Create Position (to Positions; reverse on Positions: Held by (agent)) and Has access to (to Systems; reverse: Agents with access). Add Platform, and record the agent's actual access in Notes.
3. **Triggers.** Create Starts (to Procedures; reverse: Triggers). Add Type (select: Schedule, Email on arrival, On request, Other event), Schedule or event, and Current implementation.
4. **Skills,** only when two or more procedures share know-how. Create Used by procedures (to Procedures; reverse: Skills used).
5. **Tasks.** If the workspace has no Tasks database, create one at the top level. If it has one, create the relation in it without changing its other properties unless the owner approves. Add a relation to Agents or to Positions (for example, "Raised by agent") and, in a project-based business, a relation to Jobs.
6. **Derived properties,** best-effort: Performing agent on Procedures (through Performed by, then Held by (agent)) and on Triggers (through Starts); Systems touched on Triggers; Performing agents on Skills; and Roles, Procedures and Triggers on Agents (through Position).

**Step 8. Hand the first step to an agent.** Extend the chain from Phase A for the first agent step:

1. **Agent:** the AI front end that does the step, with its Platform and the systems it has access to.
2. **Position held by the agent:** it reports to the owner's position, and it takes the role that owns the responsibility.
3. **Procedure:** change Performed by to the agent's position and set the Autonomy.
4. **Trigger:** what starts the procedure.
5. **Systems,** only if the procedure uses tools.

Fill in the rest with defaults so that the owner meets no ceremony: Status is Active (Planned if the work is not running yet), Last reviewed is today's date, Type is Internal, the role takes the position's name, and Autonomy is Draft for approval. Keep Department, Role and Responsibility even when there is only one of each: they keep who is in charge, what the duties are, what outcome is needed and how it gets done as separate things, so that the setup can grow without being rebuilt. When the chain is built, show it to the owner in plain language, one line per record.

**Step 8b. Capture meetings (optional).** When the owner records meetings or wants them captured, add this after the first agent step works:

1. **Systems:** add the recorder or notes tool, and the calendar if it is not yet recorded, with their Access methods.
2. **Meetings database:** create it as described under "Meetings", and add the relation from Tasks.
3. **Procedure and trigger:** write the procedure "Process a meeting" with its position, systems and Autonomy (Draft for approval), and its trigger.
4. **Consent:** point the owner to the recording-consent note in the Data policy on [Operating Model agent guide](https://prothro.site/ai/agents.md).

Start by hand (the owner adds a transcript, and the agent processes it on request). Automate capture once the owner trusts the output.

**Step 9. Write the home page.** The home page is the human front door. Give it one short line for AI assistants that points to the Operating Model agent guide. Include a map of the department pages and the entity databases under each, where the registry databases are, where files live outside Notion, and where Secret data lives (a pointer only). Don't copy the rules; link to them. Record front-end mechanics, such as a routine's name and id, in the Trigger's Current implementation, and keep each front end's own instruction file a pointer to these pages.

**Step 10. Record the owner's own rules.** Write the owner's own data examples, sending policy and any other deviation from the defaults on the workspace's own rules page, and leave the agent guide unchanged. Never write a password, a full account number or a security answer on any page.

**Step 11. Meet the quality bar and verify.** The items below are checks, not requirements. Where the owner has chosen otherwise (for example, an existing structure that fails an item), record the choice on the workspace's own rules page and treat the item as passed. Check each item, fix what fails, and then give the owner a short summary and any open questions, each with your recommendation.

- [ ] The home page links to the department pages and to the Operating Model agent guide.
- [ ] Each entity database is a full-page database under its department page, and the registry databases sit at the top level.
- [ ] All registry databases that exist have the properties and relations in the schema, and each relation works in both directions.
- [ ] Every position has at most one holder, and the reporting chain of every agent position and external position ends at an internal position held by a person.
- [ ] Every role has one position and one department, and every active role has at least one responsibility.
- [ ] Every responsibility is an outcome with "Why it matters" and "Done looks like", and its Accountable position names a person-held internal position.
- [ ] Every active procedure holds numbered steps that someone could follow cold, names its Performed by position and ends with guardrails. A procedure that an agent performs also names the systems it depends on and its triggers.
- [ ] Every trigger (a schedule, an arriving email, a request or another event) starts at least one procedure.
- [ ] Every agent has access to the systems its procedures depend on, and its actual access is recorded.
- [ ] Any calendar or recorder that procedures use is a System, and meeting transcripts are stored at the Confidential level.
- [ ] Every documentation page and registry row carries "Last reviewed" (People records and entity records excepted) and no "Maintained by" or model stamp. Page bodies describe only the current state, and Notion's built-in page history keeps the record of changes.
- [ ] No page contains Secret data.
- [ ] An owner has approved anything that sends messages, spends money or changes the owner's records.
- [ ] Names are consistent, with no placeholders, duplicates or orphan records, and grammar and spelling are correct throughout.

## Worked example: a subcontractor insurance check

This illustrative example traces one chain for a sole-proprietor home builder. The names and tools are invented.

1. **Department: Administration.** Purpose: "Contracts, insurance, licenses and compliance." Head: Owner. Its department page holds the insurance requirements policy, and the Companies database (one page per subcontractor or vendor) is a full-page database under it. The Jobs database sits under the page of the department that runs the work (for example, Construction).
2. **Person-held position: Owner.** Held by the builder. Type: Internal. It heads every department.
3. **Agent position: Compliance Coordinator.** Held by (agent): Compliance. Reports to: Owner. Type: Internal.
4. **Role: Compliance Coordinator.** Position: Compliance Coordinator. Department: Administration.
5. **Accountable position: Owner, derived.** The position is held by an agent, so its accountable position is the position it reports to.
6. **Agent: Compliance.** Has access to: email and the cloud drive.
7. **Responsibility.** "Every subcontractor working on an active job has a current certificate of insurance on file." Why it matters: an uninsured subcontractor exposes the business to claims and can delay a draw. Done looks like: before a subcontractor's coverage lapses, the owner has a drafted request to that company, and no one starts work on a job without coverage on file.
8. **Procedure: Certificate of insurance check.** Performed by: Compliance Coordinator. Depends on: email and the cloud drive. Autonomy: Draft for approval once the agent performs it; until then the Owner position performs it by hand. Steps, summarized: (1) list the companies linked to active jobs in the Jobs database; (2) read each company's insurance expiration date on its Companies page; (3) for any that expire within 30 days or are missing, draft a request to the company's contact; (4) create a task for each gap, related to the job; (5) report the results to the owner. Guardrails: follow the data policy; send nothing without approval.
9. **Trigger.** Type: On request ("run the insurance check"). Once the owner trusts the output, a second trigger can run it every Monday at 7:00 AM, recorded with its platform name and id in Current implementation.
10. **The whole chain.** The builder holds Owner. The agent Compliance holds the Compliance Coordinator position, which reports to Owner and has the Compliance Coordinator role in Administration. The role owns the responsibility, which the Certificate of insurance check fulfills and its trigger starts. Owner is the derived accountable position at every step.

The responsibility names no tool, the procedure could be followed cold by another agent or a new hire, the trigger can change without rewriting the steps, and the facts the procedure reads live on the Companies and Jobs pages rather than in the procedure.

*End of setup.md.*
