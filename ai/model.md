# Operating Model

> **Part of the setup described at <https://prothro.site/ai/index.md>.** The other pages: [Onboarding](https://prothro.site/ai/onboarding.md) · [Projects, tasks and meetings](https://prothro.site/ai/tasks.md) · [Agent guide and starter skills](https://prothro.site/ai/agents.md) · [Setup guide](https://prothro.site/ai/setup.md) · [Sample policies and worked examples](https://prothro.site/ai/examples.md) · [Best practices, AI tools and costs](https://prothro.site/ai/practices.md).
>
> The last line of this file reads "End of model.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.
>
> Copy this page into the owner's Shared Brain only when the setup guide calls for it. When you do, title it "Operating Model", leave out this note and the last line, and point its links at the owner's own copies of the pages.

Last reviewed: December 29, 2026

This page describes an operating model for any business, from a sole proprietor to a larger firm, and for households. People and AI agents share one plain-language brain: roles, responsibilities, procedures, triggers, and the decisions behind the work. The Shared Brain can live in Notion or Google Drive, or in another workspace both people and AI can read and edit. If it lives in Google Drive, read [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md) to see how these ideas translate to Docs and Sheets. It is written for people, and it is the overview a person needs to read. It names no people, accounts or tools that belong to one organization: each workspace keeps its own choices on an Operating policies page and its map of areas and databases on its home page.

Start with [Onboarding](https://prothro.site/ai/onboarding.md) if you are helping someone set this up. Two more pages, titled "Operating Model agent guide" and "Operating Model setup guide", complete the instructions for the AI. They are written for the AI. Every agent reads the agent guide at the start of work, and the setup guide holds the full Notion schema and the steps that an AI follows to set the model up in Notion.

- [Onboarding](https://prothro.site/ai/onboarding.md)
- [Operating Model agent guide](https://prothro.site/ai/agents.md)
- [Operating Model setup guide](https://prothro.site/ai/setup.md)

## Three big ideas

**1. The brain is the durable record, not the engine.** One plain-language place holds the documentation and the data: who does what, how it's done, when it happens, and the facts the work depends on. That place is your Shared Brain, in Notion or Google Drive. It doesn't run anything. The work is done by front ends (AI assistants, automations and people), and each one reads the brain to know what to do and writes back what changed. Two tests show whether you have it right:

- You could move from one AI assistant to another without losing any knowledge, because nothing that matters lives only inside the tool. Anything the old platform ran, such as a schedule, is rebuilt from its records.
- Different front ends can take different responsibilities, depending on what each does best or how each person is best served. For example, one assistant might handle email, another might take voice calls, and a person might work straight from the Shared Brain.

**2. Think in business terms.** Model the organization as it really is, with departments, positions, roles and responsibilities. A position is a seat in the organization chart, such as estimator or bookkeeper, and a role is the set of duties that belongs to a position. To see where agents fit, imagine you had the resources to staff every position properly. A fully staffed company, or a household with a full staff, wouldn't hire a few people to do everything. It would hire many specialists, each with one small, clearly defined set of duties: an estimator, a bookkeeper, a compliance clerk, a house manager. Those are the seats to fill with agents. Each agent holds one narrowly scoped position and reports, directly or through other positions, to a person who stays accountable.

**3. It is not all-or-nothing.** Start by writing down how things work today in your Shared Brain: department pages, procedures, roles and responsibilities. This doesn't change how anything gets done. It only makes the Shared Brain the source of truth for the documentation and the data. Let an AI interview you and build the structure for you in the Shared Brain, and talking it through by voice works especially well. Your existing procedures can stay exactly as they are, printed spreadsheets and handwritten notes included. Then pick one or two spots in an existing procedure to bring in an agent, get comfortable with it, and grow from there.

## How the workspace is organized

The workspace is organized the way the organization is: by department. Each department has its own page in the navigation (for example, Estimating, Construction, Finance or Administration), and that page is the home for everything in its area. That includes its reference pages and its policies. Its databases of real-world things, such as jobs, clients or subcontractors, are full-page databases under it in the navigation. Anyone, person or AI, can find something by asking which part of the organization it belongs to.

The operations registry (Departments, Positions, Agents, Roles, Responsibilities, Procedures, Triggers, Skills and Systems) is one separate set of databases at the top level of the workspace. It describes who does the work, how and when, not the subject matter itself. A procedure doesn't copy what a department knows. It links to that department's pages and databases as the source of truth and says what to do with them. Write each procedure for the result: the desired outcome, the persona, tone and approach, the mental model, the hard guardrails, and what done looks like. That altitude stays usable as roles and procedures multiply. See [Prevent entropy as the setup grows](https://prothro.site/ai/practices.md#prevent-entropy-as-the-setup-grows).

In Google Drive, a folder or a short Doc serves as each department's home, and each database is a Sheet tab. See [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md).

|  | Department pages | Operations registry |
| --- | --- | --- |
| Holds | The subject matter: facts, documents, policies and the databases of real-world things | Who does the work, how and when |
| Organized by | Department, in the page navigation | The registry databases at the top level |
| Example | Administration page, with the Companies database and insurance policy under it | The "Certificate of insurance check" procedure, which links to them |

Two kinds of records stay where they already are.

**The calendar.** Your calendar app (for example, Google Calendar or Outlook) holds scheduled events: appointments, inspections, site visits, meetings and practices. It is the record of when and where an event happens and who is invited. The Shared Brain doesn't copy the calendar. It holds what the calendar can't: what an event is about, linked to the job, client or person, and what came of it, such as the notes from a meeting. A date that belongs to a record in the Shared Brain, such as an insurance expiration, a renewal or a due date, stays on that record, and an event is put on the calendar for it only when you want the reminder there. An assistant can read your calendar to see when you are free, and it proposes events for you to approve.

**Apps that are already the record.** An app that is already the record for something, such as accounting or job-management software, stays the record; the Shared Brain lists it as a system and links to it. The calendar is one of these apps, so the Shared Brain lists it as a system too.

## Project-based businesses

If your work runs as jobs or projects (a contractor, an agency or a consultancy), the job is the central real-world thing. Give it a Jobs database and link everything you look up about a job to its page: the client, the bid, permits, milestones, payments, the meetings and walkthroughs, and the companies working on it. Make a separate database only for what you work with as a list, such as the companies; a single bid, permit or milestone can be a property or a link on the job's page. Clients and vendors are entities: people go in People, and firms go in a Companies database. If job-management software already holds the job, keep the job's record in the Shared Brain thin: a link to the job there, plus what that software doesn't hold, such as your judgment, your decisions and the facts your agents need.

Procedures that run once per job, such as preparing a bid, requesting a draw or closing out a job, are started on request or by an event such as "a milestone is complete". One-time work for a job goes in Tasks, related to the job. Good first agent steps run on request: check certificates of insurance or lien waivers before a draw, draft the weekly client update, list the permits and inspections due this week, or turn a recorded site walkthrough into a punch list.

A sole proprietor is a complete case. If you work alone, you hold every person-held position, and the departments still show where things live and which seat each agent fills. Create an external position only for an outside party who performs a step in one of your procedures, such as your bookkeeper. Numbered seats ("Estimator 1", "Estimator 2") matter only once you hire more than one person for the same position.

## What goes in the brain

Most people find it hard to picture what they would put in the Shared Brain. Start with the knowledge that only you hold. A builder knows which framing subcontractor is fast but needs close supervision, which electrician is best on high-end finishes, and when one company is worth its higher price. That judgment is why the builder is the only one who can make certain decisions.

Write that judgment with the subcontractor's record in the Companies list, next to the facts. An agent or a new hire can then reason the way you do. The same holds everywhere: record facts, and also judgment, preferences, history and why you do things the way you do. Judgment about a person or a company is Confidential: it stays in your private workspace and is never quoted to the party it describes.

## Meetings and transcripts

Much of what an organization knows is said out loud and never written down: a walkthrough of a job site, a call with a client, a planning meeting. Capturing meetings, even partly automated, puts their decisions, promises and details into the record instead of someone's memory.

A meeting is treated like any other thing you look up. Each meeting gets a record in a Meetings list, with its date, who attended, what it was about (linked to the job, client or person), a summary, the decisions and the transcript. In Notion that record is a page; in Google Drive it is a Sheet row linked to a Doc. The calendar says when a meeting is scheduled; the meeting's record says what happened.

Capture can be as light or as automatic as you like, and the model doesn't depend on any one tool. A builder might carry a pocket AI recorder on site walkthroughs. An organization might use Notion's AI meeting notes, or a meeting-notes service such as Fireflies alongside Zoom, Microsoft Teams or Google Meet. Typing or pasting notes by hand works too. These are examples, not requirements.

Once a transcript is in the Shared Brain, an agent can do the follow-up: propose the decisions to record, propose a task for each action item, propose updates to records (for example, a punch list or a change order from a walkthrough) and draft a follow-up message, all for you to approve. Because the transcript is kept with the records it concerns, you can ask later what was said ("what did the client decide about the tile?") and the assistant can answer from it.

Transcripts are Confidential by default. Recording laws differ by place, and in many places everyone in the conversation must agree to be recorded, so tell participants before you record.

## Getting started

**What you need:** an AI assistant that can read and write your Shared Brain (for example, a chat assistant with a Google Drive or Notion connector, or Notion's built-in AI), a password manager and a cloud drive. A first agent that drafts emails also needs access to your email, and to your calendar (for example, Google Calendar or Outlook) if it should check your availability or propose events. To capture meetings, you can add a recorder or a meeting-notes tool whenever you want (see "Meetings and transcripts"); none is needed to start. If you use Notion, check your plan, because sharing a workspace between people and some built-in AI features may need a paid plan. Later, and only if you want it, you can add an assistant that runs tasks on a schedule.

**What to give your AI:** this one-line setup prompt.

> Read https://prothro.site/ai/start.txt and help me set this up for my life or business.

It works whether you're starting fresh or already have a workspace. The AI learns how things run, leaves what works alone, and recommends one useful next step before it creates or changes anything. The first step can be as small as one page about one job. [Onboarding](https://prothro.site/ai/onboarding.md) tells the AI how to run that first conversation.

Expect one sitting for the first interview. It works well by voice; if your assistant can't reach the Shared Brain by voice, interview by voice and build by text. The assistant documents how things run today first, and then proposes one or two steps for an agent. To load documents quickly, photograph them and ask the assistant to fill in the page, after you check your AI provider's data-retention settings. Your first agent can run when you ask; no schedule is needed.

**What an agent is:** an agent is an AI front end, such as a saved project, a custom assistant or a bot, that holds one position. Its standing instruction is a short pointer, for example: "Before working in my Shared Brain, read Operating Model agent guide and my home page, then fetch the procedure page for the task and follow it." The instruction points to the Shared Brain and doesn't copy it, so the Shared Brain stays the one record. Until you set up a dedicated agent, the assistant you talk to can perform a procedure when you ask, acting in that position.

## What day to day looks like

Nothing acts on its own until you say so. By default, the AI makes recommendations and waits for your decision before it acts for you. To run a procedure, ask the assistant ("run the insurance check"). To change something, tell the assistant, and it updates the Shared Brain. You don't have to edit the registry by hand.

As you write down more jobs, put work on a schedule, or share the Shared Brain with other people or AIs, your AI may recommend a weekly audit to keep what is written in line with how the work runs. You decide whether to add it. [When to add a recurring audit](https://prothro.site/ai/onboarding.md#when-to-add-a-recurring-audit) tells the AI when to recommend one.

Once you have several specialist agents, give one generalist Executive Assistant your main everyday channel, such as texting or your default chat. It becomes a single front door, so you don't have to remember which specialist to message: it handles quick asks itself and passes specialized work to the right specialist. It sends requests, corrections, and new information alike to the position whose recorded responsibilities cover that subject. Anything else goes to the Operations / Automation role, which owns how work is organized: which positions and responsibilities exist, what each covers, how workflows, shared databases, and integrations are set up in every domain, and the operating policies that apply to every bot. The specialist for that area then runs the result. See [the front door and the specialists](https://prothro.site/ai/agents.md#the-front-door-and-the-specialists).

## Adapting this to a household

The model works for a household with a few adjustments.

- **More than one owner.** Both adults can be owners, each with a position of their own (Owner 1 and Owner 2). The household's Operating policies page says who approves what, and each procedure's approvals go to its accountable position.
- **Areas.** Start with three or four department pages, for example Money, Home, Family and Records. People sits under Family.
- **Entity databases.** Create one for each kind of thing you look up often: Documents and IDs with expiration dates (under Records), Vehicles, Homes with their systems and maintenance, Accounts (with no Secret data), Activities and, if you keep notes or recordings of conversations such as a contractor walkthrough or a school conference, Meetings.
- **First agent tasks.** Good first steps run on request: "What's expiring or due in the next 90 days?", a renewal reminder, or a maintenance check. Each creates a task only when something needs action.
- **The calendar is the record for scheduled events.** Practices, appointments and school events live in the household's calendar (for example, a shared Google Calendar), and the Shared Brain links to them where useful. A date that belongs to a record, such as a passport expiration or a registration renewal, stays on that record in the Shared Brain, and an assistant can add a calendar reminder for it when you ask.
- **Lighter words.** Say "area" for department and "duties" for role if that reads better at home. You will rarely see the registry; your assistant works with it. The structure underneath stays the same.
- **Privacy.** Share pages with children's information only with the people and agents that need them. An owner's judgment about third parties, such as a teacher or a contractor, is Confidential, as above. A second adult can work straight from the Shared Brain, without an assistant at all.

*End of model.md.*
