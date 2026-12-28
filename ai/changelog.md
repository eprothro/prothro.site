# Changelog

Publish an entry only if an existing adopter (or their AI) would actually need to check or change something in their own workspace. Skip copy edits, HTML or layout reorganizations, naming tweaks, and same-day build iterations.

The Operations / Automation role owns keeping the operating system healthy and current. Its weekly anti-entropy audit procedure reads this file, evaluates any new architectural recommendations against the owner's actual setup, applies high-confidence, low-risk improvements within the owner's autonomy rules, and escalates lower-confidence or consequential questions through the front door in plain language.

## 2026-12-28

**What changed.** Onboarding now includes a Day 2 no-connector reuse loop: a plain ChatGPT, Claude, or Grok user pastes or attaches the Shared Brain in a fresh chat, then copies the updated section back into the doc. A $0 Google Drive start is one plain doc for one job; organized folders and Sheets come later. Two-tier outbound comms treat a specialist workspace as the working desk and the front door as the owner escalation path. The Operations / Automation role is the IT guy; the weekly anti-entropy audit is one of its procedures, not the role itself. `/ai` also has an optional AI-only front-end field-notes layer at `/ai/front-ends/<platform>.md`, starting with `/ai/front-ends/grok-bot.md`, loaded only when running on that front end.

**What an adopter's AI should check or adjust.** If the owner has no live Notion or Drive connector, use the Day 2 paste-or-attach loop and write updates back into the doc. If they start for $0 in Drive, begin with one plain doc for one job. If they already run several cooperating agents, confirm a specialist workspace is the working desk, owner-facing items go through the front door, and the Operations / Automation role is separate from its weekly audit procedure. If you are running on Grok Bot, load `https://prothro.site/ai/front-ends/grok-bot.md`; skip it on any other AI app.
