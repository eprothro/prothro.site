# Changelog

Architectural changes only. Copy edits, visual tweaks, and typo fixes do not belong here.

An adopter's AI reads this file to see whether `/ai` changed in a way that should be reflected in the owner's setup.

## 2026-12-28

**What changed.** `/ai/` stays anchored on the Shared Brain: one portable workspace in Notion or Google Drive that any AI can read and operate. Front-door RACI routing, generalist-to-specialist delegation, the two-tier outbound comms model, and always-loaded specialist ownership now live on `/ai/agents/` as the multi-agent scaling layer. A single AI reading one workspace does not need that layer.

**What an adopter's AI should check or adjust.** If the owner uses one AI and one workspace, leave the Shared Brain setup as it is and do not add a front door or specialists. If they already run several cooperating agents, check that one assistant is the front door; that each specialist's always-loaded instructions list the outcomes it owns and the RACI and escalation contract; that a specialist's own workspace is treated as its working desk, not as owner notification; and that anything needing the owner's attention, decision, or action escalates to the front door as a concise brief. Wait for a yes before changing anything.
