# Sample policies and worked examples

> **Part of the setup described at <https://prothro.site/ai/index.md>.** The other pages: [Onboarding](https://prothro.site/ai/onboarding.md) · [Projects, tasks and meetings](https://prothro.site/ai/tasks.md) · [Overview of the model](https://prothro.site/ai/model.md) · [Agent guide and starter skills](https://prothro.site/ai/agents.md) · [Setup guide](https://prothro.site/ai/setup.md) · [Best practices, AI tools and costs](https://prothro.site/ai/practices.md).
>
> The last line of this file reads "End of examples.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.
>
> Tool choices, costs, and best practices are in [Best practices, AI tools and costs](https://prothro.site/ai/practices.md): "Choose the AI tools at the edges", "What it costs and how to start for $0", "Interview the owner by voice before writing a role or procedure", "Run a weekly anti-entropy audit", and the other best practices. Those sections have the same names and anchors there.
>
> **Contents:** [Sample: Operating policies](#sample-operating-policies) · [Worked chains](#worked-chains) · [Chain 1: a subcontractor insurance check (small business)](#chain-1-a-subcontractor-insurance-check-small-business) · [Chain 2: the monthly spending review (household)](#chain-2-the-monthly-spending-review-household) · [Chain 3: a weekly health and habit check-in (household)](#chain-3-a-weekly-health-and-habit-check-in-household)

This page shows the Operating Model in use. It has two parts:

1. A sample owner's Operating policies page, showing how one owner overrides the defaults on the [Operating Model agent guide](https://prothro.site/ai/agents.md).
2. Three worked chains, each tracing a Role through its Responsibilities, Procedures and Triggers.

Everything here is illustrative. Names of people are replaced with positions (Owner 1, Owner 2), and the household examples are composites. Replace them with your own.

## Sample: Operating policies

The [Operating Model](https://prothro.site/ai/model.md) is written for any household or organization. Each workspace keeps its own choices on an Operating policies page, linked from its home page. Where a rule on that page differs from a default on the [Operating Model agent guide](https://prothro.site/ai/agents.md), the owner's page wins for that workspace. The sample below is one household's page. This household keeps its Shared Brain in Notion; a household in Google Drive keeps the same choices in Docs and Sheets.

This owner chose to let agents send some messages without asking first. That is this household's choice, not the default. Unless you decide otherwise, your agents make recommendations, and you decide before they act.

---

### Operating policies (household sample)

This page holds this household's own choices for the operating model described on Operating Model. Where a rule here differs from a default on Operating Model agent guide, this page wins for this workspace.

#### Sending email and messages

**Our policy:** when an agent is highly confident that it is following the owner's delegation intent, even if the owner did not spell it out, it acts and sends rather than handing over a draft message. When it is not highly confident, it writes a draft message and asks. This replaces the default for outgoing messages on [Operating Model agent guide](https://prothro.site/ai/agents.md#sending-email-and-messages) for this workspace only.

- **Content owner:** the agent whose position owns a subject (for example, the Records Manager for household documents) owns what the message says.
- **Sending account:** agents send from Owner 1's email. A routine sends only when its saved instructions explicitly say to send.
- **Email guardrail:** agents never label, archive or delete the owner's email.
- **How this is carried out** depends on the front end, and is recorded in that front end's own skill, which points back to this page.

#### Notifications

This household uses two-tier comms. A specialist's own chat is its working desk and record: it may keep routine notes, check details and status logs there, with no assumption that the owner will see or answer them. They email the owner only when the owner has instructed it.

The front door is the escalation path to the owner. When a specialist needs the owner's input and the request is urgent, or a note in its own chat has gone stale (the agent judges when), it sends an escalation, written at level 4 of The agency ladder, to the Executive Assistant. The Executive Assistant checks that the escalation is concise, properly formatted and at level 4, with a recommendation and a quick yes-or-no question, and sends a weak or overly long request back to the originating agent to tighten. It honors quiet windows the owner sets, such as "stop texting me for an hour" or holding texts until morning, by queuing non-emergency escalations until the window ends. It texts approved escalations to the owner, naming which agent needs input, and relays the owner's texted reply back to that agent.

Any specialist role may choose between keeping occasional prioritized questions on its own working desk and requesting a gated outbound phone call through the Executive Assistant when a topic warrants a bigger intake or a complex discussion, since the owner prefers phone calls for those. The specialist sends the Executive Assistant its name (X), the estimated duration (Y minutes), the topic (Z), and an interview script or list of questions. The Executive Assistant gatekeeps the request under the same level-4 agency and quiet-window rules as text escalations, then texts the owner asking whether X can call for Y minutes to discuss Z now, or what time works.

If the owner replies "yes" or "now", the Executive Assistant places the outbound call right away, runs the specialist's script, and relays the full transcript and takeaways back to the specialist. If the owner gives a later time, the Executive Assistant schedules a one-time text check-in at that time ("Ready for that Y-minute call with X now?") and dials as soon as the owner confirms. It never cold-dials on a timer.

Notifications are never rows in the Tasks database. A note in a specialist's own chat is not owner notification.

#### Agent names and outside sign-off

- An agent is named "Name · Household position title", for example "Records · Household Records Manager". The Name is a short, plain noun for the job (for example Records, Automation or Scheduling). The position title is the name of the position the agent holds.
- In emails and messages to anyone outside its own chat, an agent signs "Name (AI Agent) · Household position title", for example "Records (AI Agent) · Household Records Manager". "(AI Agent)" tells recipients right away that an AI wrote the message.
- Avoid fun or persona names: names must stay usable as the number of agents grows, and agents route requests by name.
- One exception: the agent that holds the Executive Assistant position may have a persona name, because it is the front door and has a contact card entry. Procedures and Triggers still refer to positions, roles or responsibilities, such as Executive Assistant, not to persona or agent names.

#### Temporary project roles

A project-scoped position lives under the department that owns the finished outcome and carries an explicit closeout and retirement condition. Once the handoff is complete and the agent is retired, its Position, Role, Agent, Procedures and Triggers move to Retired in Notion.

#### Weekly audit

The Operations / Automation role is this household's IT guy: it owns how work is organized, including which positions and responsibilities exist and what each covers; it designs and builds new or changed workflows, shared databases, and integrations in every area, owns the operating policies that apply to every bot, and keeps the setup healthy and current. In this sample, the Automation Manager position, held by the Automation agent, staffs that role. The weekly audit is one of its procedures, not the role itself. Every Monday around 8:00 AM (trigger Monday registry audit), it compares the registry with what is actually deployed, leaves a non-urgent request with each bot active that week to reconcile its own memory with the Shared Brain on its next turn, reviews procedures against the right-altitude standard, and reads <https://prothro.site/ai/changelog.md> for new architectural recommendations. High-confidence, low-risk improvements that the owner's autonomy rules already allow are applied, and the workspace record is updated first. Full audit notes stay in the Automation agent's own workspace. Lower-confidence or consequential questions go to the Executive Assistant, the front door, as a concise brief in plain language. It recommends one improvement each week.

#### Tasks database

- The household uses the owner's existing Tasks database for one-time work.
- Its Agent select property marks which agent owns or raised a row ("Which agent owns or raised this task. Blank means a person created it."). Assignee stays a person (Owner 1 or Owner 2). An agent-owned task has an Agent value and no Assignee; a task for a person that an agent raised has both.
- Agents edit only the rows they created (Agent is set), with one exception: the Task Manager may edit the owner's own Tasks rows when the owner asks or approves a triage batch.

#### Org chart

Owner 1 and Owner 2 each hold an owner position. Every position held by an agent reports to Owner 1. In the chart, an arrow points from a position to the position it reports to. The chart is drawn from the Positions database (Held by, Held by (agent) and Reports to) and is updated whenever a position or a reporting line changes (the "Record in the Shared Brain first" rule).

```mermaid
flowchart BT
  subgraph People["Positions held by people"]
    O1["Owner 1"]
    O2["Owner 2"]
  end
  P1(["Finance Manager<br/>agent: Finances"]) --> O1
  P2(["Records Manager<br/>agent: Records"]) --> O1
  P3(["Automation Manager<br/>agent: Automation"]) --> O1
  P4(["Executive Assistant<br/>agent: Assistant"]) --> O1
  P5(["Health Manager<br/>agent: Health"]) --> O1
  P6(["Task Manager<br/>agent: Tasks"]) --> O1
  P7(["Facilities Manager<br/>agent: Facilities"]) --> O1
```

#### Data and files

- **Judgment about outside people and companies** (for example, the owner's notes on a coach, a contractor or a vendor) is Confidential and is never quoted to them, as the "Data policy" on Operating Model agent guide sets out.
- **Where Confidential and Internal data may live:** the shared household Notion teamspace or the household cloud drive.
- **Notion and the drive:** Notion holds information and the cloud drive holds files. Scans and files live in the drive and are linked from Notion, because that is where files go, not because of their classification.
- **Notion teamspaces:** the shared household teamspace is the default home for shared household knowledge and operations documents. Each owner also keeps a personal private space for personal material.
- **Never delete files.** Moving anything to the trash needs the owner's approval, except for the old document rows described below.
- **Drive sharing:** the household drive folder is not shared with anyone without the owner's OK.
- **Old Notion rows for household documents:** as an override of the default that moving things to the trash needs approval, a row may be moved to the trash without asking only when the Records agent is highly confident that a newer document replaces it. Otherwise it is marked Superseded.

#### Automation granularity

The Monday registry audit and the weekly improvement pick are one automation. The insurance-card email watcher stays separate.

#### Working with the owner

- **Business terms.** The owner describes how the household runs in operations terms: who handles what, what happens when, and what an agent may do on its own. The agent chooses where that belongs in the registry, describes the change back in plain language, and does not ask the owner to pick records, databases or properties.
- **Decisions.** The agent leads with its recommendation, mentions alternatives only when the owner should strongly consider them, and then asks clear yes-or-no questions. This is level 4 of The agency ladder.
- **Apply, verify, report.** The agent applies a change only after the owner says yes, re-reads the records to confirm it, and reports in business terms. It shows tables or diagrams only when the owner asks or when the change is structural.
- **Ask first.** The agent asks before it changes who is accountable for something, who gets contacted, how much autonomy an agent has, or where existing pages live.
- **One-off or standing.** When the owner gives an instruction that may be one-time, the agent asks whether it is a one-off or a standing rule before it records it as a responsibility, procedure or trigger. A one-off becomes a Tasks row.
- **Writing.** Everything an agent writes or drafts for the owner uses correct grammar, and agents are precise about terminology.

#### Agent-specific notes

- **Departments:** the Owner 1 position heads every department today.
- The **Executive Assistant** is the front door. It answers quick one-off questions and handles unowned one-offs itself. It routes requests, corrections, and new information to the position whose recorded responsibilities already cover that subject. Anything else goes to the Automation Manager, including work that would change what a position covers; the relevant domain owner supplies the details and runs the result. It also gatekeeps text and voice-call escalations to the owner from role agents, as described under "Notifications". A specialist's own chat is not the path to the owner.
- **Records** may send email from Owner 1's email to Owner 1 or Owner 2, and to nobody else, under the owner's saved send rule.
- **Social Security card scans** are Secret and live only in the password manager.

---

**What this sample shows.** Compared with the defaults on the agent guide, this owner changed four things: agents may send when they are highly confident of the owner's intent, instead of always drafting; urgent requests reach the owner by text through one gatekeeping assistant; superseded document rows may be trashed by the Records agent without asking; and escalations and decisions are written at level 4 of the agency ladder. Everything else on the page records choices the defaults leave open, such as naming, notification channels and where files live.

## Worked chains

Each chain follows one role from its department down to its triggers. The first is the setup guide's example for a small business. The next two are household examples.

### Chain 1: a subcontractor insurance check (small business)

This illustrative example traces one chain for a sole-proprietor home builder. The names and tools are invented. It is repeated from the [Operating Model setup guide](https://prothro.site/ai/setup.md).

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

### Chain 2: the monthly spending review (household)

This example traces one household role from department to trigger. It shows the level of detail, the separation of outcomes from procedures and the two-way links that the setup guide calls for. It is a composite, and no real figures, links or account details appear in it.

1. **Department: Finance.** Purpose: "Money, statements, budget and accounts." Status: Active. Head: the Owner 1 position. Roles: Finance Manager.
2. **Person-held position: Owner 1.** Held by Owner 1. Type: Internal. Description: "Head of the household. Reports to no one. Accountable for the roles in its Roles property and for the agent positions that report to it." It reports to no one and heads every department, including Finance.
3. **Agent position: Finance Manager.** Held by (agent): Finances. Reports to: Owner 1. Type: Internal. Status: Active. Description: "Keeps the household's financial records current: the annual financial statement, the monthly spending review and the budget." Roles: Finance Manager. Procedures performed: Monthly spending review, Answer replies to the spending review, Update the budget, and Refresh the annual financial statement.
4. **Role: Finance Manager.** Position: Finance Manager. Department: Finance. Status: Active. The page body states the role's purpose ("Keeps the household's financial records current and ready when needed"), lists its three responsibilities, each linked (the annual financial statement, the monthly spending review and the household budget), and names its position. The next sections trace the last two.
5. **Accountable position: Owner 1, derived.** Nothing is typed in for this. The Finance Manager position is held by an agent, so its accountable position is the position it reports to, Owner 1. The role, its responsibilities and its procedures read the same value through the chain.
6. **Agent: Finances.** Status: Active. Position: Finance Manager. Has access to: email, the budget spreadsheet, the cloud drive and the bank feed. It signs outgoing messages "Finances (AI Agent) · Household Finance Manager". Its Roles, Procedures and Triggers are derived from its position.
7. **Responsibilities (outcomes).**
   - "The owners know each month how spending compared with the budget, and nothing unexpected goes unnoticed." Why it matters: a monthly look at spending against the household budget lets the owners see how the month went, notice surprises (such as an unfamiliar merchant, a duplicate charge or a subscription change) and decide together whether anything needs to change. It's a sanity check, not a judgment: the budget is a baseline, and fun spending is treated as living life. Done looks like: after each statement cycle closes, the owners get a monthly spending review by email. It shows total spending compared with the budget, the main non-cashflow expenses, and any questions about unclear charges. Questions they send back in the review thread are answered in the same thread, and their notes (such as reimbursements) are recorded in the transaction ledger.
   - "The household budget stays current and reflects how the household actually spends." Why it matters: the monthly spending review compares spending with the budget, so the budget has to stay a fair baseline. When a budget line is out of date, or a new line is decided, the review stops being useful. Done looks like: the budget sheet has current lines that match the owners' decisions, and budget changes are made only after an owner approves them. Changes are proposed only when several months show a consistent pattern.

   Notice that neither responsibility names a tool, a performer or a step. Those belong to procedures.
8. **Procedures (each holds its own steps).** Every procedure opens with a callout stating that it is tool-agnostic, and then uses these sections: Purpose, Systems of record, Steps and Guardrails. How each procedure is run on a platform is recorded on its Trigger, in Current implementation, not on the procedure page. Each is performed by the Finance Manager position, and its accountable position, Owner 1, is derived.
   - *Monthly spending review* (fulfills the monthly responsibility; started by the trigger "Monthly spending review schedule"). Depends on: email, the budget spreadsheet and the bank feed. Informed: Owner 1 and Owner 2. Autonomy: Act then inform. Steps, summarized: (1) add the new transactions for the statement cycle that just closed to the ledger and categorize them, and never rebuild the whole ledger; (2) separate household from business spending, leave out transfers between the household's own accounts and card payments, and let refunds and noted reimbursements reduce spending; (3) compare spending with the budget and with the previous month, and call out large charges, new merchants, duplicate charges, fees and subscription changes; (4) write the review in a warm, informative tone that never shames, and ask about unclear charges; (5) send the review to the holders of the Informed positions, Owner 1 and Owner 2, under the owner's standing permission for this routine. Guardrails: follow the data policy; show account numbers only as the last four digits; never delete files or history; never label, archive or delete email; no purchases, payments or money movement.
   - *Answer replies to the spending review* (fulfills the monthly responsibility; started by the trigger "Reply in a spending review thread"). Depends on: email and the budget spreadsheet. Informed: Owner 1 and Owner 2. Autonomy: Act then inform. Steps, summarized: (1) when an owner replies in a review thread, read the thread, and stop if the new message is the agent's own reply (a loop guard); (2) record what they said, such as what a charge was or whether a reimbursement is expected, in the ledger; (3) reply in the same thread to the holders of the Informed positions, answering their question or confirming what was recorded. Guardrails: replies go only to the holders of the Informed positions; follow the data policy; never label, archive or delete email.
   - *Update the budget* (fulfills the budget responsibility; started by the trigger "Owner asks Finances"). Depends on: the budget spreadsheet. Autonomy: Draft for approval. Steps, summarized: (1) when an owner decides on a budget line (adding, changing or removing one), update the budget sheet to match; (2) when several months show a consistent pattern that the budget does not reflect, propose a change to the owner with the reasoning; (3) make the change only after the owner approves it; (4) keep the decided amounts in the budget sheet, which is a practical choice recorded as such under the data policy. Guardrails: never change the budget without the owner's approval; never delete files.
9. **Triggers (the replaceable "when").** Every trigger page opens with a callout, then gives its purpose, who runs it, its schedule or event, and its output. The performing agent of each, Finances, and the systems it touches are derived from the procedure it starts.

| Trigger | Type | Schedule or event | Current implementation | Starts |
| --- | --- | --- | --- | --- |
| Monthly spending review schedule | Schedule | Monthly on the 29th around 9:00 AM, plus March 1 as the stand-in for February in years without a February 29. | The scheduled routine that runs the Finances agent, recorded with its platform name and id. | Monthly spending review |
| Reply in a spending review thread | Email on arrival | New mail in Owner 1's email; acts only on an owner's replies in a monthly spending review thread, and skips its own replies. | The email-triggered routine that runs the Finances agent, recorded with its platform name and id. | Answer replies to the spending review |
| Owner asks Finances | On request | An owner asks the Finances agent in its chat to add, change or review a budget line. | A request in the Finances agent's chat. | Update the budget |

   A trigger is deliberately separate from its procedure, so the schedule or the front end can change without rewriting the steps.

10. **The whole chain.** Owner 1 (Person) holds the Owner 1 position. The agent Finances holds the Finance Manager position, which reports to Owner 1. The Finance Manager position has the Finance Manager role in the Finance department, which Owner 1 heads. The role has the responsibility "The owners know each month how spending compared with the budget…", which is fulfilled by the procedures "Monthly spending review" and "Answer replies to the spending review", which the Finance Manager position performs and their triggers start. Owner 1 is the derived accountable position at every step, and every link can be followed in both directions.

**Why this example meets the quality bar.**

- Each responsibility is an outcome with a reason and a definition of done, and none names a tool.
- Each procedure has numbered steps that another agent could perform cold, names its systems of record by description, lists the systems it depends on, and states guardrails.
- Each trigger is separate from its procedure and records its timing exactly, including the edge case for February 29.
- Accountability is derived, not typed, and the agent's position reports to a position held by a person.
- No credentials, account numbers or other Secret data appear anywhere in the records.

### Chain 3: a weekly health and habit check-in (household)

This example shows a role that was stood up with a voice interview (see [Interview the owner by voice before writing a role or procedure](https://prothro.site/ai/practices.md#interview-the-owner-by-voice-before-writing-a-role-or-procedure)). It is a composite. The habits, goals and thresholds are invented, and the owner's own health details belong only in the private workspace.

1. **Department: Health.** Purpose: "Health, habits and routines for each member of the household." Head: Owner 1.
2. **Person-held position: Owner 1.** Type: Internal.
3. **Agent position: Health Manager.** Held by (agent): Health. Reports to: Owner 1. Type: Internal.
4. **Role: Health Manager.** Position: Health Manager. Department: Health. Purpose: "Helps each person keep the habits they chose, and learns over time what works for them."
5. **Accountable position: Owner 1, derived.**
6. **Agent: Health.** Position: Health Manager. Has access to: the Health list in the Shared Brain and the owner's chat.
7. **Responsibilities (outcomes).**
   - "Each person knows whether they are keeping the habits they chose, and small slips are noticed early." Why it matters: a habit only shows whether it works if it is kept long enough to judge, and a missed day is easier to recover from when someone notices it soon. Done looks like: once a week, each person gets a short check-in that says what they planned, what they logged, and one question about anything that got in the way.
   - "The household's picture of what works for each person stays current." Why it matters: the check-ins are only useful if they reflect each person's current goals, routines and preferences. Done looks like: each person's Health Profile records their goals, current habits, what they are trying to find out, and what they have decided to stop.
8. **Procedures.**
   - *Weekly habit check-in* (fulfills the first responsibility). Performed by: Health Manager. Depends on: the Shared Brain. Autonomy: Act then inform. Steps, summarized: (1) read each person's Health Profile for the habits they chose and what they are trying to find out; (2) read the week's log of what they reported; (3) compare the two, and note missed days and anything the person said about them; (4) send a short check-in in the owner's chat: what was planned, what was logged, and one question; (5) record the reply on the person's profile or log. Guardrails: follow the data policy; health information is Confidential; do not give medical advice beyond what the profile records; never shame a missed day.
   - *Update the Health Profile* (fulfills the second responsibility). Performed by: Health Manager. Depends on: the Shared Brain. Autonomy: Draft for approval. Steps, summarized: (1) when a person states a new goal, habit or preference, or decides to stop one, propose the change to their profile; (2) when several weeks of check-ins show a consistent pattern, propose what it suggests, with the reasoning; (3) make the change only after the person approves it. Guardrails: never change a goal without the person's approval.
9. **Triggers.**

| Trigger | Type | Schedule or event | Current implementation | Starts |
| --- | --- | --- | --- | --- |
| Weekly check-in schedule | Schedule | Every Sunday evening. | The scheduled routine that runs the Health agent, recorded with its platform name and id. | Weekly habit check-in |
| Person tells Health about a change | On request | A person tells the Health agent in its chat about a new goal, habit or preference, or a decision to stop one. | A message in the Health agent's chat. | Update the Health Profile |

10. **The whole chain.** Owner 1 holds the Owner 1 position. The agent Health holds the Health Manager position, which reports to Owner 1 and has the Health Manager role in Health. The role owns both responsibilities, which the two procedures fulfill and their triggers start. Owner 1 is the derived accountable position throughout.

*End of examples.md.*
