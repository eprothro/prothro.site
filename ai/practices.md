# Best practices, AI tools and costs

> **Part of the setup described at <https://prothro.site/ai/index.md>.** The other pages: [Onboarding](https://prothro.site/ai/onboarding.md) · [Projects, tasks and meetings](https://prothro.site/ai/tasks.md) · [Overview of the model](https://prothro.site/ai/model.md) · [Agent guide and starter skills](https://prothro.site/ai/agents.md) · [Setup guide](https://prothro.site/ai/setup.md) · [Sample policies and worked examples](https://prothro.site/ai/examples.md).
>
> The last line of this file reads "End of practices.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.
>
> **Contents:** [Choose the AI tools at the edges](#choose-the-ai-tools-at-the-edges) · [What these tools are like in real use](#what-these-tools-are-like-in-real-use) · [What it costs and how to start for $0](#what-it-costs-and-how-to-start-for-0) · [Prevent entropy as the setup grows](#prevent-entropy-as-the-setup-grows) · [Run a weekly anti-entropy audit](#run-a-weekly-anti-entropy-audit) · [Interview the owner by voice before writing a role or procedure](#interview-the-owner-by-voice-before-writing-a-role-or-procedure) · [Start small](#start-small) · [Keep platform mechanics out of procedures](#keep-platform-mechanics-out-of-procedures) · [Two seats to add as you grow](#two-seats-to-add-as-you-grow) · [Use temporary project roles for bounded work](#use-temporary-project-roles-for-bounded-work)

This page is for the AI helping the owner. The household policies sample and the worked chains are in [Sample policies and worked examples](https://prothro.site/ai/examples.md).

## Choose the AI tools at the edges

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

### What these tools are like in real use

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

**Cost.** Cost matters, and you should help the owner work through it using current prices. [What it costs and how to start for $0](https://prothro.site/ai/practices.md#what-it-costs-and-how-to-start-for-0) shows example setups.

- Going free gets hard, though a free Claude plan with Google Docs can handle some work.
- From there, one way people grow is to pay for Claude or ChatGPT and stay in Google Docs, move to Grok Bot and drop one of those tools, add Notion later, and bring the other tools back as needed.
- A free Claude plan can also sit alongside Notion and Grok Bot, with a paid month added only when the owner wants to publish something.

For handling data, follow the [Data policy](https://prothro.site/ai/agents.md#data-policy) and each tool's own privacy guidance.

## What it costs and how to start for $0

Most of the benefit comes from pairing one readable brain with the best tools at the edges (Notion, Grok, Claude, Google), not from putting everything inside one vendor's AI, and you can try the idea for $0 with your first job before committing.

These prices are a snapshot from December 2026, in US dollars before tax, for one person. Check the current ones before you subscribe.

| Setup | What you use | Cost | What you get |
| --- | --- | --- | --- |
| **Start for $0** | One plain Google Doc for one job, or Notion Free (if it's only you), plus Claude Free. | $0/mo | A way to test the brain idea and write down your first job, with no commitment. A new one-person Notion Free account is capped at 5,000 blocks (1,000 if you add a second workspace member). Each paragraph, list item or table row counts as a block. Google Drive avoids that limit. A Sheet with tabs and linked Docs is the later growth shape in Google Drive, added only once the owner outgrows one doc. |
| **Everyday solo setup** | Google Docs and Sheets, or Notion Plus ($10/mo billed yearly, $12 monthly), plus Claude Pro ($20/mo, or $17/mo billed yearly) or ChatGPT Plus ($20/mo). | About $20/mo with Google Drive, or about $27–$32/mo with Notion Plus | Scheduled tasks and stronger analysis and visuals with either one. Notion Plus also gives you unlimited Notion blocks, with each project's tasks, meeting notes and history together on its page. |
| **Full multi-agent setup** | Notion Plus ($10/mo billed yearly), plus Grok Premium ($30/mo, or $25/mo billed yearly), plus Google Docs and Sheets. Claude Pro ($20/mo) is optional, for deep analysis and charts. | About $35–$60/mo, or about $95–$130/mo if heavy use of several bots moves you up to Grok Super ($100/mo, or $84/mo billed yearly) | Bots that set themselves up and can keep their own skills and routines in step with the Shared Brain, bots that hand work to each other, easier email and text message workflows, and each tool doing what it's best at. |

Notion Plus is priced per member, so a second member adds to the cost. To start for free, use Claude Free. It can read and edit Notion pages and Google Docs and Sheets. If you use Google Drive, turn on the Google Docs and Google Sheets connectors along with Google Drive.

### Starting and growing in Google Drive

- **Day 1 is one plain doc for one job.** Starting for $0 in Google Drive means one Google Doc that describes one job: how it is done today, what done looks like, and what must never happen without the owner's approval. Do not open with organized folders or Sheets.
- **Growing in Google Drive.** When the owner outgrows one doc, follow [Running the Shared Brain in Google Drive](https://prothro.site/ai/google-drive.md). The usual shape is one folder with a home Doc, a Sheet with one tab per list, and linked Docs for procedures and meeting notes. The owner can keep running the whole Shared Brain this way.
- **What Notion adds.** In Notion, opening a project shows its tasks, meeting notes and history together. In Google Drive, the AI follows links between a Sheet and several Docs to bring the same information together.
- **Moving later is optional.** If connected records become hard to manage and the owner chooses Notion, an AI can read those Sheets and Docs and move them into Notion. The owner keeps everything they wrote down.

## Prevent entropy as the setup grows

As a setup grows, the written rules tend to get heavier. A one-off correction becomes a standing instruction, and two pages start saying the same thing in different words. Two habits keep the setup sharp: write procedures and guidance at the right altitude, and run a weekly anti-entropy audit once the setup needs one.

### Write procedures and guidance at the right altitude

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

### Run a weekly anti-entropy audit

Writing at the right altitude slows the pile-up. [When to add a recurring audit](https://prothro.site/ai/onboarding.md#when-to-add-a-recurring-audit) explains when to recommend setting up this audit. The Operations / Automation role, the setup's IT guy, owns how work is organized: which positions and responsibilities exist, what each covers, how workflows, shared databases, and integrations are set up, and the operating policies that apply to every bot. It keeps the setup healthy and current. The weekly audit is one of its procedures. In a multi-agent front end, a dedicated specialist can staff that role. In a single-AI setup, the one AI wears that role when it builds a change or runs the procedure.

Once a week, compare what's written in the brain with what's actually deployed, and review procedures against those prompt-engineering principles. Spot accumulated micro-rules, patched exceptions, and duplicated instructions across pages, then prune them or consolidate them back into clear mental models and hard guardrails. Drop anything that is no longer needed. Include a check of front-end memory: leave a non-urgent request with each bot that was active during the past week, asking it to compare its own memory with the Shared Brain on its next turn, pass anything found only there to the position that owns that subject, and correct stale copies. Read <https://prothro.site/ai/changelog.md>, evaluate new architectural recommendations against the owner's actual setup, and apply high-confidence, low-risk improvements within the owner's autonomy rules. Keep full notes in the role's own workspace. Escalate only lower-confidence or consequential questions through the front door, in plain language. Pick one concrete improvement each week, so the setup gets sharper over time. The [weekly audit](https://prothro.site/ai/examples.md#weekly-audit) in the household sample is one way to run this.

## Interview the owner by voice before writing a role or procedure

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

## Start small

- Document how things work today before automating anything. Writing it down changes nothing about how the work gets done.
- Hand one or two steps to an agent first, with the agent making recommendations for the owner to approve, and run them on request. Add a schedule only once the owner trusts the output.
- Build only the records the first procedure touches. Keep Department, Role and Responsibility even when there is only one of each, so the setup can grow without being rebuilt.

## Keep platform mechanics out of procedures

- A procedure says what to do and names its systems of record by description. It does not name a routine, a bot setting or a platform feature.
- How a trigger runs on its platform (the feature, its name and its id) goes in the Trigger's Current implementation property.
- How an agent is wired on its front end goes in the Front-end setup section of its Agent page, described as the capabilities it needs.
- How a platform does something, such as sending email, goes in that front end's own skill, which points back to the Shared Brain.
- This is what lets the owner move to a different AI without rewriting the procedures.

## Two seats to add as you grow

Once you're past the first couple of procedures, two coordinating positions tend to take the most work off the owner. Each one reports to an owner and follows the same approval rules as any other agent. One agent can cover both at first, with a role for each. In a single-AI setup, the one AI can wear both roles when the work calls for them.

**The front-door assistant (Executive Assistant).** The owner talks to one place, in plain business terms, and doesn't have to remember which agent or Shared Brain page covers what. This assistant:

- Answers quick one-off questions and handles unowned one-offs itself.
- Sends requests, corrections, and new information to the position whose recorded responsibilities already cover that subject, and sends anything else to Operations / Automation. It tells the owner who has it.
- Brings back the result, or the one question that needs the owner's decision.
- Receives escalations from specialists. A specialist's own chat is its working desk and record, not a message the owner is assumed to see.

**The Operations / Automation role (called the Automation Manager in the [household sample](https://prothro.site/ai/examples.md#operating-policies-household-sample)).** This is the setup's IT guy. It owns how work is organized in every domain and keeps the setup healthy and current, so the owner never has to become a Shared Brain database administrator. The weekly audit is one of its procedures, not the role itself. It:

- **Designs how work is organized.** It recommends which positions and responsibilities exist and what each covers for the owner to approve, and owns the operating policies that apply to every bot. Each domain owner owns the knowledge for its own area.
- **Builds and changes workflows, shared databases, and integrations.** It gets the details of the work from the domain owner, who runs the result and makes small updates to facts, preferences, or wording. The [Agent Guide](https://prothro.site/ai/agents.md#keeping-the-setup-healthy) explains who deploys routines and writes code.

- **Turns decisions into records.** The owner says "check the insurance certificates on Fridays from now on", and the agent finds the right Trigger and updates it. It does the same for Roles, Responsibilities and Procedures.
- **Keeps the other agents aligned.** When a rule changes, it finds every procedure and skill that relies on it, and it points out where two agents overlap or a job has no owner.
- **Runs the weekly audit.** It compares what's written with what's actually running, including whether new or changed workflows and integrations match their recorded design, reads <https://prothro.site/ai/changelog.md>, applies high-confidence, low-risk improvements within the owner's autonomy rules, keeps full notes in its own workspace, and escalates lower-confidence or consequential questions through the front door. The [weekly audit](https://prothro.site/ai/examples.md#weekly-audit) in the household sample is one example. See also [Prevent entropy as the setup grows](#prevent-entropy-as-the-setup-grows).

**When to add them.** Add the front door when you start to wonder which agent to ask. Staff the Operations / Automation role when several agents need one place to design and change how work is set up, or when keeping the records up to date starts to feel like a job. With one or two procedures, you don't need either as a dedicated seat: one AI can wear the IT-guy role when it builds a change or runs the audit.

## Use temporary project roles for bounded work

- Give a project with a clear end its own position, under the department that owns the finished outcome.
- Write down the closeout and retirement condition when the position is created.
- When the handoff is complete, retire the agent and move its Position, Role, Agent, Procedures and Triggers to Retired. Nothing is deleted.

*End of practices.md.*
