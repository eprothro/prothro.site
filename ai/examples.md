# Samples and best practices

> **Part of the setup described at <https://prothro.site/ai/index.md>.** The other pages: [Onboarding](https://prothro.site/ai/onboarding.md) · [Projects, tasks and meetings](https://prothro.site/ai/tasks.md) · [Overview of the model](https://prothro.site/ai/model.md) · [Agent guide and starter skills](https://prothro.site/ai/agents.md) · [Setup guide](https://prothro.site/ai/setup.md).
>
> The last line of this file reads "End of examples.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.
>
> Setting up a new role or procedure? Start with the voice interview: [Interview the owner by voice before writing a role or procedure](https://prothro.site/ai/examples.md#interview-the-owner-by-voice-before-writing-a-role-or-procedure).

This page shows the Operating Model in use. It has three parts:

1. A sample owner's Operating policies page, showing how one owner overrides the defaults on the [Operating Model agent guide](https://prothro.site/ai/agents.md).
2. Three worked chains, each tracing a Role through its Responsibilities, Procedures and Triggers.
3. Best practices from running the model, led by the voice interview pattern for standing up a new role or procedure.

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

The Operations / Automation role is this household's IT guy: it owns keeping the operating system healthy and current. In this sample, the Automation Manager position, held by the Automation agent, staffs that role. The weekly audit is one of its procedures, not the role itself. Every Monday around 8:00 AM (trigger Monday registry audit), it compares the registry with what is actually deployed, reviews procedures against the right-altitude standard, and reads <https://prothro.site/ai/changelog.md> for new architectural recommendations. High-confidence, low-risk improvements that the owner's autonomy rules already allow are applied, and the workspace record is updated first. Full audit notes stay in the Automation agent's own workspace. Lower-confidence or consequential questions go to the Executive Assistant, the front door, as a concise brief in plain language. It recommends one improvement each week.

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
- The **Executive Assistant** is the front door. It answers one-off questions and routes each request to the agent whose position owns the area. It also gatekeeps text and voice-call escalations to the owner from role agents, as described under "Notifications". A specialist's own chat is not the path to the owner.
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

This example shows a role that was stood up with a voice interview (see "Best practices" below). It is a composite. The habits, goals and thresholds are invented, and the owner's own health details belong only in the private workspace.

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

## Best practices

### Interview the owner by voice before writing a role or procedure

When standing up a new role or procedure, have the AI interview the owner out loud instead of asking the owner to write a spec. People describe how they actually decide much more naturally in conversation than in writing, and the follow-up questions catch the rules of thumb that a written spec leaves out.

**How it works**

1. **Set aside about 10 minutes** for a voice conversation: a phone call, or voice chat in the assistant's app. Tell the owner what the interview is for.
2. **The AI asks one question at a time** and follows up on the answers. Useful questions:
   - What is this role for, and what would someone notice if it weren't done?
   - Walk me through the last time this happened. What did you do first?
   - How do you decide? What do you always check, and what are your rules of thumb?
   - What does "good" look like when this is done well? What does "bad" look like?
   - What should never happen? What needs your approval?
   - When should this happen: on a schedule, when something arrives, or when you ask?
   - Where do the facts live today: a page, a spreadsheet, an app, or your head?
3. **Capture judgment, not only steps.** The reasons behind decisions, preferences and exceptions are what let an agent act the way the owner would.
4. **The AI turns the conversation into a draft**: the Role, its Responsibilities (each with why it matters and what done looks like), and each Procedure with numbered steps, systems and guardrails, plus the Trigger that starts it. Platform details stay off the procedure.
5. **The owner reviews the draft** and corrects it before anything is built. The AI asks yes-or-no questions about each part, leading with its recommendation.
6. **Record the approved version in the Shared Brain first**, then set up the front end to point to it.

**Why it works.** The owner talks, and the AI does the structuring. The owner never has to learn the registry's terms or design databases. A short conversation also surfaces the exceptions and preferences that decide whether an agent is trusted with the work.

**After the first interview,** a specialist can keep learning through occasional, prioritized questions in chat rather than one big intake, and can ask for a short call when a topic needs a longer discussion.

### Start small

- Document how things work today before automating anything. Writing it down changes nothing about how the work gets done.
- Hand one or two steps to an agent first, with the agent making recommendations for the owner to approve, and run them on request. Add a schedule only once the owner trusts the output.
- Build only the records the first procedure touches. Keep Department, Role and Responsibility even when there is only one of each, so the setup can grow without being rebuilt.

### Keep platform mechanics out of procedures

- A procedure says what to do and names its systems of record by description. It does not name a routine, a bot setting or a platform feature.
- How a trigger runs on its platform (the feature, its name and its id) goes in the Trigger's Current implementation property.
- How an agent is wired on its front end goes in the Front-end setup section of its Agent page, described as the capabilities it needs.
- How a platform does something, such as sending email, goes in that front end's own skill, which points back to the Shared Brain.
- This is what lets the owner move to a different AI without rewriting the procedures.

### Prevent entropy as the setup grows

As a setup grows, the written rules tend to get heavier. A one-off correction becomes a standing instruction, and two pages start saying the same thing in different words. Two habits keep the setup sharp: write procedures and guidance at the right altitude, and run a weekly anti-entropy audit once the setup needs one.

#### Write procedures and guidance at the right altitude

Long, rigid rule lists become brittle as a system grows. Piling on instructions also degrades both instruction-following and task solving. Write for the result:

- State the desired outcome, the persona, tone and approach, and the mental model: what this job is for, how someone who does it well thinks about it, and how they come across while doing it.
- Name only the hard boundaries: safety, spending, approvals, and other non-negotiables.
- Give concrete "done" criteria, or a short example, where they help.
- Leave the method to the model's reasoning, unless an exact format or sequence is itself the requirement.

A procedure can still use numbered steps when another person or agent needs to follow the work cold. The pages stay usable as the setup grows when each one carries the outcome, the persona, tone and approach, the mental model, the hard boundaries, and what done looks like.

Further reading:

- [Anthropic: Effective Context Engineering for AI Agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Anthropic: The New Rules of Context Engineering for Claude 5 Generation Models](https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/)
- [Curse of Instructions / ManyIFEval (ICLR 2025)](https://openreview.net/forum?id=R6q67CDBCH)
- [On the Paradoxical Interference between Instruction-Following and Task Solving (2026)](https://arxiv.org/html/2601.22047)

#### Run a weekly anti-entropy audit

Writing at the right altitude slows the pile-up. [When to add a recurring audit](https://prothro.site/ai/onboarding.md#when-to-add-a-recurring-audit) explains when to recommend setting up this audit. The Operations / Automation role, the setup's IT guy, owns keeping the operating system healthy and current. The weekly audit is one of its procedures. In a multi-agent front end, a dedicated specialist can staff that role. In a single-AI setup, the one AI wears that role when it runs the procedure.

Once a week, compare what's written in the brain with what's actually deployed, and review procedures against those prompt-engineering principles. Spot accumulated micro-rules, patched exceptions, and duplicated instructions across pages, then prune them or consolidate them back into clear mental models and hard guardrails. Drop anything that is no longer needed. Read <https://prothro.site/ai/changelog.md>, evaluate new architectural recommendations against the owner's actual setup, and apply high-confidence, low-risk improvements within the owner's autonomy rules. Keep full notes in the role's own workspace. Escalate only lower-confidence or consequential questions through the front door, in plain language. Pick one concrete improvement each week, so the setup gets sharper over time. The [weekly audit](#weekly-audit) in the household sample is one way to run this.

### Choose the AI tools at the edges

**The trap to avoid is a setup that only you can update.** A common way for an AI setup to go wrong is to keep the instructions and automations inside each tool's own settings: a project's instructions box, a custom assistant, a saved prompt. Often you are the only one who can edit them. When a preference or a procedure changes, you have to find five different boxes and edit each one by hand, and the one you miss keeps following the old rule. That is a large part of why managing AI tools takes up so much time.

**What to look for in a tool:**

- **It can read and edit the Shared Brain, in Notion or Google Drive.** Then its own instructions can be a short pointer to your pages, and the rules stay in one place.
- **It can set itself up and keep itself up to date.** When a procedure changes, you say so once. The AI updates the Shared Brain first, and then its own skills, schedules and triggers to match. You approve the change and don't copy and paste it.
- **It can start work without you,** on a schedule or when something arrives, if the job calls for that.
- **It asks first** before it sends, spends or deletes anything.

**Where each one is useful today.** This is a snapshot from December 2026. These tools change quickly, and Claude and ChatGPT are both getting better at updating their own setup, so check what the current version can do before you choose.

| Tool | Good for | Watch for |
| --- | --- | --- |
| **Grok Bot** | Setting itself up from a conversation. It can create and update its own skills, routines and schedules from what's written in the Shared Brain. It suits recurring work, work that starts when something arrives, and drafting emails and text messages, and several bots can hand work to each other. | It needs a paid plan, and there is no permanent free tier. After you change a procedure, ask it to update itself, or give it a routine that checks the Shared Brain for changes. |
| **Claude** | Analyzing data, making charts, reasoning through complicated questions and writing clearly. It connects to Notion and Google Docs and Sheets, can help write its own skills, and can run scheduled tasks on paid plans. | Project instructions and custom setups have usually needed more upkeep by hand. Keep them to a short pointer to the Shared Brain. |
| **ChatGPT** | General chat and voice. Many people already know it, so it's a good place to start if it's what you use. It can connect to Notion and run scheduled tasks. | You edit a project's instructions by hand in its settings, so they easily become a silo. Custom GPTs were retired for most accounts in December 2026, and instructions kept only there had to be moved. Whether it can edit your Google Drive or Notion depends on your plan and connection. |
| **Notion AI** | Quick edits, summaries and questions, right inside the brain, with nothing to connect. | Regular use needs a Business or Enterprise plan. On those plans its custom agents can run on a schedule and handle email, but text messages and work that mostly happens in other apps usually fit better elsewhere. |

You don't have to pick only one, and the one you already use is a fine place to start, as long as it can read and edit your Google Drive or Notion. Whichever you use, keep the rules in the Shared Brain and give each tool a short pointer to them. A change is then made once, and a new tool starts from the same pages.

#### What these tools are like in real use

These notes come from one person's experience using these tools for everyday work and automation. Use them to help the owner choose tools that fit their work, not as a fixed path. Weigh them with what the owner is trying to do, the tool they already use, how much automation they want, their budget, and what each tool can do today. Recommend a fit, explain the tradeoff, and let the owner decide.

**How much automation the owner wants is the main question.**

- **A few tasks to start.** Someone who is just getting started, or who wants help with only a couple of things, is usually happier with a general-purpose AI such as Claude, ChatGPT or Gemini. Choose the one that fits their work, and add a tool built for automation later if they need it.
- **Running a household or a business with a lot of automation.** As automation grows, a tool with independent, specialized agents becomes the stronger recommendation. The key is specialization. When one general-purpose assistant has to hold the context and instructions for many different procedures, that set grows too large to keep in mind, and each procedure gets done less well. People also tend to go back and forth trying to get the instructions just right, which rarely settles it. Separate agents, each with its own focus, avoid that problem.

**Grok Bot**

- Strong at automation, especially for running a household or a business with many recurring jobs.
- Its main advantage is independent, long-running agents, each with a single persona or purpose. That structure is what makes a team of specialists practical.
- It is focused on getting things done. Claude and ChatGPT tend to be more content to discuss the work.
- Its browser and credential handling work well in practice. Other assistants have added similar browser agents, so check what they can do today.
- Someone could do most of what they need with Grok Bot alone.
- Its interface is less sleek and polished than Claude's or ChatGPT's. If that doesn't matter to the owner, it is very capable.

**Claude**

- Very strong at data analysis, dashboards and data visualization, and at visual design.
- A good fit for keeping track of something data-heavy, such as managing a team, where its analysis, its connection to Google Sheets and its visuals work together.
- It doesn't generate images such as photos. Its visual strengths are charts, dashboards and design. It is a poor fit for someone who mainly wants to create images for fun.
- Automation is more limited, because automations live inside projects and projects can't see each other.

**ChatGPT**

- A strong choice for image generation, including images made for fun.
- A general-purpose tool, comfortable for someone starting out or handling a few tasks.
- Its approach to automation is general-purpose, so the limits of keeping many procedures in one assistant apply.

**Gemini**

- Gemini has been used less than the other tools here, so treat the notes below on its working style and automation as impressions and check what it can do today.
- It seems action-oriented, somewhat like Grok Bot, though that is only an impression.
- Its approach to automation is general-purpose, closer to ChatGPT's.
- It is strong at image generation, including images made for fun.
- It is a reasonable recommendation, especially for someone who already uses it.

**Combining tools.** These are examples of how tools have been combined, not required sequences:

- Start with a general-purpose AI and add Grok Bot later if automation grows.
- Start with Grok Bot if the owner doesn't mind its less polished formatting, and add Claude later for data visualization and for sharing polished output.
- For a business, one approach is to start with Grok Bot and Notion, then add Claude later if needed.

**Cost.** Cost matters, and you should help the owner work through it using current prices. [What it costs and how to start for $0](https://prothro.site/ai/examples.md#what-it-costs-and-how-to-start-for-0) shows example setups.

- Going free gets hard, though a free Claude plan with Google Docs can handle some work.
- From there, one way people grow is to pay for Claude or ChatGPT and stay in Google Docs, move to Grok Bot and drop one of those tools, add Notion later, and bring the other tools back as needed.
- A free Claude plan can also sit alongside Notion and Grok Bot, with a paid month added only when the owner wants to publish something.

For handling data, follow the [Data policy](https://prothro.site/ai/agents.md#data-policy) and each tool's own privacy guidance.

### What it costs and how to start for $0

Most of the benefit comes from pairing one readable brain with the best tools at the edges (Notion, Grok, Claude, Google), not from putting everything inside one vendor's AI, and you can try the idea for $0 with your first job before committing.

These prices are a snapshot from December 2026, in US dollars before tax, for one person. Check the current ones before you subscribe.

| Setup | What you use | Cost | What you get |
| --- | --- | --- | --- |
| **Start for $0** | One plain Google Doc for one job, or Notion Free (if it's only you), plus Claude Free. | $0/mo | A way to test the brain idea and write down your first job, with no commitment. A new one-person Notion Free account is capped at 5,000 blocks (1,000 if you add a second workspace member). Each paragraph, list item or table row counts as a block. Google Drive avoids that limit. A Sheet with tabs and linked Docs is the later growth shape in Google Drive, added only once the owner outgrows one doc. |
| **Everyday solo setup** | Google Docs and Sheets, or Notion Plus ($10/mo billed yearly, $12 monthly), plus Claude Pro ($20/mo, or $17/mo billed yearly) or ChatGPT Plus ($20/mo). | About $20/mo with Google Drive, or about $27–$32/mo with Notion Plus | Scheduled tasks and stronger analysis and visuals with either one. Notion Plus also gives you unlimited Notion blocks, with each project's tasks, meeting notes and history together on its page. |
| **Full multi-agent setup** | Notion Plus ($10/mo billed yearly), plus Grok Premium ($30/mo, or $25/mo billed yearly), plus Google Docs and Sheets. Claude Pro ($20/mo) is optional, for deep analysis and charts. | About $35–$60/mo, or about $95–$130/mo if heavy use of several bots moves you up to Grok Super ($100/mo, or $84/mo billed yearly) | Bots that set themselves up and can keep their own skills and routines in step with the Shared Brain, bots that hand work to each other, easier email and text message workflows, and each tool doing what it's best at. |

Notion Plus is priced per member, so a second member adds to the cost. To start for free, use Claude Free. It can read and edit Notion pages and Google Docs and Sheets. If you use Google Drive, turn on the Google Docs and Google Sheets connectors along with Google Drive.

#### Starting and growing in Google Drive

- **Day 1 is one plain doc for one job.** Starting for $0 in Google Drive means one Google Doc that describes one job: how it is done today, what done looks like, and what must never happen without the owner's approval. Do not open with organized folders or Sheets.
- **Growing in Google Drive.** When the owner outgrows one doc, follow [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md). The usual shape is one folder with a home Doc, a Sheet with one tab per list, and linked Docs for procedures and meeting notes. The owner can keep running the whole Shared Brain this way.
- **What Notion adds.** In Notion, opening a project shows its tasks, meeting notes and history together. In Google Drive, the AI follows links between a Sheet and several Docs to bring the same information together.
- **Moving later is optional.** If connected records become hard to manage and the owner chooses Notion, an AI can read those Sheets and Docs and move them into Notion. The owner keeps everything they wrote down.

### Two seats to add as you grow

Once you're past the first couple of procedures, two coordinating positions tend to take the most work off the owner. Each one reports to an owner and follows the same approval rules as any other agent. One agent can cover both at first, with a role for each. In a single-AI setup, the one AI can wear both roles when the work calls for them.

**The front-door assistant (Executive Assistant).** The owner talks to one place, in plain business terms, and doesn't have to remember which agent or Shared Brain page covers what. This assistant:

- Answers quick questions and handles small requests itself.
- Passes specialist or recurring work to the position that owns it, and tells the owner who has it.
- Brings back the result, or the one question that needs the owner's decision.
- Receives escalations from specialists. A specialist's own chat is its working desk and record, not a message the owner is assumed to see.

**The Operations / Automation role (called the Automation Manager in the household sample above).** This is the setup's IT guy. It owns keeping the operating system healthy and current, so the owner never has to become a Shared Brain database administrator. The weekly audit is one of its procedures, not the role itself. It:

- **Turns decisions into records.** The owner says "check the insurance certificates on Fridays from now on", and the agent finds the right Trigger and updates it. It does the same for Roles, Responsibilities and Procedures.
- **Keeps the other agents aligned.** When a rule changes, it finds every procedure and skill that relies on it, and it points out where two agents overlap or a job has no owner.
- **Runs the weekly audit.** It compares what's written with what's actually running, reads <https://prothro.site/ai/changelog.md>, applies high-confidence, low-risk improvements within the owner's autonomy rules, keeps full notes in its own workspace, and escalates lower-confidence or consequential questions through the front door. The [weekly audit](#weekly-audit) in the household sample is one example. See also [Prevent entropy as the setup grows](#prevent-entropy-as-the-setup-grows).

**When to add them.** Add the front door when you start to wonder which agent to ask. Staff the Operations / Automation role when keeping the records up to date starts to feel like a job. With one or two procedures, you don't need either as a dedicated seat: one AI can wear the IT-guy role when it runs the audit.

### Use temporary project roles for bounded work

- Give a project with a clear end its own position, under the department that owns the finished outcome.
- Write down the closeout and retirement condition when the position is created.
- When the handoff is complete, retire the agent and move its Position, Role, Agent, Procedures and Triggers to Retired. Nothing is deleted.

*End of examples.md.*
