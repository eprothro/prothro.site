# Changelog

Architectural changes only. Copy edits, visual tweaks, and typo fixes do not belong here.

The Operations / Automation role owns keeping the operating system healthy and current. Its weekly anti-entropy audit procedure reads this file, evaluates any new architectural recommendations against the owner's actual setup, applies high-confidence, low-risk improvements within the owner's autonomy rules, and escalates lower-confidence or consequential questions through the front door in plain language.

## 2026-12-28

**What changed.** The HTML pages are now the human guide, and the `.md` files, `/ai/llms.txt`, and `/ai/changelog.md` are the authoritative AI spec. `/ai/updates/` is the human companion to this changelog. Sample rules, the weekly audit, and the seats-to-add guidance now treat the Operations / Automation role as the IT guy, the weekly audit as one of its procedures, and specialist chat as a working desk rather than owner notification.

**What an adopter's AI should check or adjust.** Read the Markdown spec, not the HTML, when setting up or auditing a workspace. If the owner already runs the weekly audit, confirm it reads this file, applies high-confidence low-risk improvements within the autonomy rules, keeps full notes in its own workspace, and sends only lower-confidence or consequential questions to the front door as a plain-language brief. Align any sample Notifications rule with two-tier comms: specialist chat is the working desk and record; the front door is the escalation path to the owner.

## 2026-12-28

**What changed.** `/ai/` stays anchored on the Shared Brain. Front-door RACI, two-tier comms, always-loaded specialist ownership, and the Operations / Automation role now live on `/ai/agents/` as the multi-agent scaling layer. That role is the setup's IT guy; the weekly audit is one of its procedures, and it reads this file, applies low-risk improvements, and escalates consequential ones through the front door.

**What an adopter's AI should check or adjust.** If the owner uses one AI and one workspace, keep the Shared Brain as it is and let that AI wear the Operations / Automation role when it runs the weekly audit procedure. If they already run several cooperating agents, confirm a specialist staffs that role, runs the weekly audit procedure, reads this changelog, applies high-confidence low-risk improvements within the autonomy rules, and sends lower-confidence or consequential questions to the front door as a plain-language brief.
