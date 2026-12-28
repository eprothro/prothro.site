# Changelog

Architectural changes only. Copy edits, visual tweaks, and typo fixes do not belong here.

An adopter's AI reads this file to see whether `/ai` changed in a way that should be reflected in the owner's setup.

## 2026-12-28

**What changed.** Ownership is now a two-way contract at the top of `/ai`. The visitor's main assistant is the front door: it routes, consults, and delegates domain work and structural changes, handles a one-off only when no position owns it, and treats recurring unowned work as a possible new role, designed with the position that owns operations and automation and the relevant domain owners. Specialists brief the front door instead of sending raw notes or background notifications to the owner, and the front door decides if, when, and how a recommendation, decision, or update reaches the owner. Each specialist's always-loaded instructions carry a short list of the outcomes it owns and this RACI and escalation contract, and those owned outcomes are also visible to the front door.

**What an adopter's AI should check or adjust.** If a setup already exists, check that one assistant is the front door; that each specialist's always-loaded instructions list the outcomes it owns and say to consult or hand off work outside its area and to send owner-facing recommendations, decisions, and updates through the front door; that the front door can see those owned outcomes; and that specialists do not notify the owner directly with raw notes. If recurring work has no owner, propose a new role with the operations-and-automation owner and the relevant domain owners, and wait for a yes before changing anything.
