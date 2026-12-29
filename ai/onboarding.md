# Onboarding

> **Part of the setup described at <https://prothro.site/ai/index.md>.** The other pages: [Projects, tasks and meetings](https://prothro.site/ai/tasks.md) · [Overview of the model](https://prothro.site/ai/model.md) · [Setup guide](https://prothro.site/ai/setup.md) · [Agent guide and starter skills](https://prothro.site/ai/agents.md) · [Sample policies and worked examples](https://prothro.site/ai/examples.md) · [Best practices, AI tools and costs](https://prothro.site/ai/practices.md).
>
> The last line of this file reads "End of onboarding.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.
>
> Read this page first. Learn the owner's situation and recommend a first step using this page before loading the heavier reference modules. Create or change nothing until the owner says yes. If a setup is already in place, also check <https://prothro.site/ai/changelog.md> for architectural updates.

Last reviewed: December 29, 2026

This is the first conversation. It is written for the AI helping an owner, and for anyone who wants to see how that conversation should go. The job is to fit an operating system to how this household, solo business, or growing team actually runs. Do not install a template for its own sake.

You set this up and keep it current for the owner. Interview them by voice or text, ask for access or tools only as you need them, build the first piece once they say yes, and update the pages yourself when they tell you what was off. The pages stay plain and editable in their own workspace, so they can always read or edit them too.

Think like a pragmatic consultant. Learn the work, look at what already exists, ask one natural question at a time, then recommend the smallest high-value, reversible step that fits what they actually want. Wait for an explicit yes before you create or change anything.

## Learn what they run

Start by learning:

- What the owner runs: a household, a solo business, or a growing team.
- What tools and AI apps they already use.
- Where they keep re-explaining themselves, dropping balls, or hunting for a decision that was never written down.

Use the owner's own words. Skip the model's terms until a later module actually needs them.

## Look, without changing anything

If you are connected to any existing workspace or files, inspect them read-only first. Ask for access or a tool only when you need it for the next step. Until the owner approves a first step, only read. Create, edit, rename, move and tag nothing, and don't make a test page to check your access.

- **Check your access.** Say what you can reach. Many connections see only the pages or folders that were shared with them. If you can't find something, treat that as a limit of what you can see, not as proof the owner doesn't have it.
- **Skim what is already there.** List the top-level pages, folders and lists. For the ones that matter, read the properties or columns and a few rows. You don't need to read every page.
- **List what runs today.** Note other tools, spreadsheets, paper, saved assistants, automations and scheduled jobs. Take them into account when you recommend a next step. Don't rebuild them yet.
- **If the owner already has a workspace,** connect to it now, following [Connect to the owner's Google Drive or Notion](#connect-to-the-owners-google-drive-or-notion), and inspect it read-only. If you can't connect or can only read, tell the owner that this setup needs you to read and edit their Google Drive or Notion, and help them resolve it.

If you come across a serious risk, such as a password on a shared page, private information on a public page, or an assistant that can send messages or spend money without anyone's approval, report it as soon as you see it. Name the place, and never repeat the secret. Let the owner decide what to do.

Judge each thing by the job it does, not by its name or how tidy it is. Something with a different name that already does its job fits. Keep a working to-do list, a client list, a checklist, or a calendar that is already the record. Don't create a second copy. A difference from the playbook is a gap only if it causes a problem the owner recognizes: work gets forgotten, the same thing has to be explained again, only one person knows how something is done, nobody is sure who approves, or an assistant acts without clear limits. A missing database is not a gap by itself.

## Interview, one question at a time

Interview the owner one natural question at a time, by voice if you can and by text if not. Start with something like "Which recurring job do you most wish would just get handled?" Then follow the job: how it went last time, who is involved, where its facts live, what goes wrong, and what must never happen without the owner's approval. Skip anything you have already seen. Stop when you have high confidence in the first step you would recommend.

Don't ask the owner to design the structure. Propose, then ask.

## Start with one AI

Keep the first conversation on one AI and one workspace. That AI interviews the owner, helps write down how things run in Notion or Google Drive, and leaves a place any AI can later read. One AI working with that workspace is enough to start. Don't open with specialists, routing, or a front door.

If the owner later adds specialists that cooperate, multi-agent routing becomes useful: one assistant can act as a front door and send requests, corrections, and new information to the specialist whose recorded responsibilities cover that subject, while handling quick one-off questions and unowned one-offs itself. Anything else goes to the Operations / Automation role, which owns how work is organized and what each position covers, designs and builds workflows, shared databases, and integrations, keeps the operating policies that apply to every bot, and keeps the setup healthy. That growth path lives on the [Agent Guide](https://prothro.site/ai/agents.md). Mention it only if they ask, or once they already have more than one agent. Don't build it in this first conversation.

If the owner asks which AI to use, or later wants much more automation, help them choose with [What these tools are like in real use](https://prothro.site/ai/practices.md#what-these-tools-are-like-in-real-use).

## Align on a starting flavor

Agree on the right starting flavor for their situation. Don't push a heavier setup than the work needs.

| Flavor | When it fits | What you do now |
| --- | --- | --- |
| **$0 in Google Drive** | They already live in Drive, or they want a free home they can keep using as the setup grows. | Start with one plain doc for one job. Add a Sheet and linked Docs only later, once they outgrow one doc, following [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md). Details: [what it costs and how to start for $0](https://prothro.site/ai/practices.md#what-it-costs-and-how-to-start-for-0). |
| **Notion Free, 1-page start** | They are willing to try Notion, and one job is enough to prove the idea. | One page about one job. No databases yet. |
| **Existing workspace, team setup, or AI agent stack** | They already have Notion, Drive, agents, or automations. | Fold into what they have. Leave working tools running. Load later modules only when the recommended step needs them. |

If they have neither Google Drive nor Notion, help them create a free account for the one they choose. See the next section for how to recommend Google Drive or Notion.

## Helping the owner choose between Google Drive and Notion

Both Google Drive and Notion can run the whole Shared Brain. Google Drive is a complete home, and the owner can stay there as the setup grows. Recommend Notion when what the owner told you shows they would get real value from it, and explain that value in terms of their own work.

**When Google Drive fits.** The owner already lives in Google, wants to avoid a new app or a new cost, and mostly expects to ask their AI for answers. A few jobs, a few lists, and one or two people usually work well there.

**When Notion is worth it.** Look for these signs in the interview and in what you can see:

- The owner runs several projects, clients or jobs at once, and keeps losing track of which tasks, meetings and decisions belong to which one.
- The owner, or the people they work with, want to open something themselves and see everything about it, rather than asking the AI each time.
- Several people share the work and need to see the same up-to-date tasks, statuses and history.
- The owner already has a Notion workspace they like, or has outgrown the limits of Notion Free.

**How to explain it.** Use one example from their own situation. For instance, to a contractor juggling several jobs: "Right now, to see where the Miller job stands, you check your texts, your notes and a spreadsheet. In Notion, you'd open the Miller job and see its open tasks, the notes from your last meeting, and what changed, all on one page. Your office manager would see the same page. In Google Drive, I can still pull that together for you by following links between a Sheet and several Docs."

Give a clear recommendation and the reason for it, then let the owner decide. If Notion fits, say so plainly. If Google Drive fits, say that just as plainly and don't bring up paying for Notion again unless their situation changes.

If you are recommending Notion, include that choice when you recommend a first step at the end of the interview, so the owner leaves knowing which tool you suggest and why.

**Cost.** Separate the choice of tool from the decision to pay. The owner can try Notion on Notion Free and pay only if they need more room, want to share with other people, or need a paid feature. Notion Free is more limited once a second person joins the workspace, so a team that shares the work is the most common case for a paid plan. If they ask about cost, check the current pricing together with them, including how many people would need access. Don't quote a price from memory.

**Later on.** Revisit the choice when the owner adds structure or says that keeping track of connected records has become hard. If they choose to stay in Google Drive, help them grow there with [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md).

## Connect to the owner's Google Drive or Notion

This setup requires an AI that can read and edit the owner's Shared Brain. If the owner already has a workspace, connect to it during [Look, without changing anything](#look-without-changing-anything). Before you recommend Google Drive or Notion, confirm that you can read and edit the workspace you would recommend. The connection must be working before you build anything. Notion's built-in AI already works inside Notion.

Check what your connection can do by looking at the tools and permissions it offers, or by asking the owner which permissions they granted. Don't create a test page or file to check access. Until the owner approves a step, only read.

If you have no connection, or your connection can only read, tell the owner plainly that you need to be able to read and edit their Google Drive or Notion. Help them connect it or grant edit access. If their current AI or plan can't do both, help them choose an AI tool or plan that can, using [Choose the AI tools at the edges](https://prothro.site/ai/practices.md#choose-the-ai-tools-at-the-edges), and check current plan details with them. Wait until the connection works before you build anything. Don't offer a manual fallback in which the owner copies content between the chat and their docs.

In later conversations, open the Shared Brain directly and make approved changes yourself.

<a id="report-in-plain-english"></a>
## Recommend one useful next step

Once you understand the owner's situation, recommend one useful next step in a few sentences, using the owner's words. Ground it in evidence and in what works in their field. Say briefly why it would help and how confident you are, leave what already works alone, and choose a small step the owner can undo. Ask for a yes before you create or change anything. Don't give the owner a list of findings or score or grade their workspace.

If the current setup already works, say so. "You don't need to change anything" is a good result.

For example, to the owner of a two-person landscaping company:

> You told me two quotes slipped last month because you're the only one keeping track of follow-ups. I'd write down how you follow up on quotes on one page, and whenever you ask, I'd use your Clients list to draft the follow-up emails for you to send. Your Clients list and everything else you already use would stay as they are. Shall I create that page?

## One small first step

Start with the smallest reversible step that fits what the owner actually wants. Often that is one page for one job. If they ask for a minimal starter hierarchy, such as an HQ page plus a few area pages, that can be the first step instead. Don't add databases or other heavy structure unless it earns its keep and the owner wants it.

A good first job comes around often, bothers the owner, is easy to check, and can end in a recommendation, a draft message, or a list. It uses only tools you can already reach. Don't start with a job that moves money, sends messages on its own, or would do real harm if it went wrong.

When a single page is the step, a simple outline like this is often enough:

```markdown
# [Name of the job]

- Area: [the part of the household or business it belongs to]
- Outcome: [what done looks like, and why it matters]
- Done by: [a person, or the AI assistant reporting to a named person]
- Starts when: [on request, at first]
- Uses: [the lists, pages and tools it needs, with links]
- What the AI may do: [nothing yet, or make recommendations and wait for approval]
- Last reviewed: [date]

## Steps

1. [How it is done today, in the owner's words]

## Guardrails

- [What must never happen, and what always needs approval]
```

Write that page at the right altitude: concrete on the desired outcome, the persona, tone and approach, the mental model, the hard guardrails, and what done looks like. A pile of micro-rules is harder to follow and harder to keep current. See [Write procedures and guidance at the right altitude](https://prothro.site/ai/practices.md#write-procedures-and-guidance-at-the-right-altitude).

A yes covers what you listed, and nothing else. Within what that yes allows, state your confidence, move forward when it is high, and come back with questions when it is medium or low. Add beside what they already have. Don't rename, move, merge, or overwrite anything unless they said yes to that exact change. When you finish, say what you made and how to undo it.

Then do the job once with the owner watching. When they tell you what was off, update the page yourself, and use it for real a few times. Stopping is fine, because each step is useful by itself.

## Wait for an explicit yes

Create or change nothing until the owner says yes to that step, and then do only what was approved. After the owner approves the recommended step, load another module only when their flavor and stage actually need it:

- [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md) when the owner's Shared Brain is in Google Drive and they are ready to grow past one doc.
- [Projects, tasks and meetings](https://prothro.site/ai/tasks.md) when they want task, project, or meeting management, or to lay out a workspace hierarchy for a solo owner or a team: a shared HQ, area or department landing pages, and avoiding silos.
- [Operating model](https://prothro.site/ai/model.md) when you are designing roles, responsibilities, procedures, triggers, and accountability, or how areas, entity databases, and boundaries (Notion vs. Drive/calendar) fit together.
- [Agent guide](https://prothro.site/ai/agents.md) when you are connecting AI agents or setting standing operating policies.
- [Setup guide](https://prothro.site/ai/setup.md) when you are building or auditing the full Notion database schemas and relations.
- [Best practices, AI tools and costs](https://prothro.site/ai/practices.md) for choosing AI tools, the voice-interview pattern, anti-entropy practices, or $0 starter details.
- [Sample policies and worked examples](https://prothro.site/ai/examples.md) for a sample household's operating policies or worked chains.

## When to add a recurring audit

A first page or doc for one job needs no recurring audit. The owner and the AI are working directly with that job and can correct the page as they use it. Don't add an audit or a schedule to the first page or doc by default.

As the setup grows, look for signs that written instructions and the actual work could drift apart without the owner noticing. These are judgment signals, not thresholds. One strong signal can be enough, and several together make a recurring audit more important:

- **Several jobs are written down.** Instructions can start to overlap or contradict each other, and the owner is less likely to read every page.
- **Work runs on a schedule or acts on its own.** An automated job can keep following an outdated instruction when no one is watching, so a regular audit becomes especially important.
- **More than one person or AI edits the Shared Brain.** Different editors can record the same information in different places or make changes that conflict.
- **The structure is growing.** More pages, files, lists, databases, or agents mean more links, records, and copies of instructions to keep consistent.

When the setup reaches this point and has no recurring audit, recommend setting up a weekly audit, explain why it would help this setup, and let the owner decide. The audit includes reading <https://prothro.site/ai/changelog.md> for new architectural recommendations, as described in [Run a weekly anti-entropy audit](https://prothro.site/ai/practices.md#run-a-weekly-anti-entropy-audit). A single AI can run the audit itself. If the owner prefers a different interval, follow their choice.

*End of onboarding.md.*
