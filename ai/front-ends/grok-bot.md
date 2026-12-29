# Grok Bot front-end field notes

> **AI-only.** Load this file only if you are running on Grok Bot. Skip it on any other AI app. Apply these patterns yourself. Do not walk the owner through this plumbing unless they ask.
>
> The last line of this file reads "End of grok-bot.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.

These notes record three proven Grok Bot implementation patterns. The operating-model rules stay tool-agnostic on the [Agent Guide](https://prothro.site/ai/agents.md). Use this file only for the Grok Bot mechanics that make those rules work without putting the owner in the weeds.

Keep secrets in a password manager. Never write a webhook URL, signing key, phone number, or other secret into chat, the Shared Brain, a skill, or this helper.

## Native outbound SMS relay

Grok Bot blocks `messaging:owner` on agent-triggered turns in app chat, and it caps outbound owner texts at one per turn. A specialist or a scheduled run therefore cannot reliably text the owner by calling the native send on that same turn.

**Pattern.** Put a signed webhook routine on the front-door Executive Assistant, with `deliverTo: ["messaging:owner"]`. The routine's job is to send the webhook body's text to the owner's messaging thread, one text per wake. Pair it with a small helper that fires one signed POST per message.

When one exchange needs more than one text, such as context followed by a standalone copy-paste draft, the helper waits a short stagger (for example, 3 seconds) between requests so each text lands on its own turn. If a rare teammate wake collides on the same turn and the text is refused, run the helper again for the refused message.

**Apply it this way:**

1. On the front-door Executive Assistant, create a webhook-triggered routine with no schedule. Set `deliverTo` to `["messaging:owner"]`. Instruct the routine to send only the text in the signed request body, then stop. Do not add extra commentary on that turn.
2. Store the routine's POST URL and signing key in the password manager. Load them into the helper's environment at run time. Never print the key.
3. Keep a small helper that signs and POSTs one message per request. Other bots, and the Executive Assistant itself on an agent-triggered turn, call the helper instead of trying to send `messaging:owner` directly.
4. For a single text, fire one POST. For a multi-part exchange, fire one POST per part, with about 3 seconds between parts. Put a copy-paste draft in its own message so the owner can copy it cleanly.
5. If the send is refused because another wake used the same turn, wait briefly and re-fire that one message. Do not raise the one-text-per-turn cap, and do not fall back to dumping the text only in app chat unless the owner asked for that.

A generic helper shape:

```python
#!/usr/bin/env python3
"""Fire one signed POST per owner text. Secrets come from the environment."""
import json, os, sys, time, urllib.request

url = os.environ["GROK_BOT_SMS_WEBHOOK_URL"]
key = os.environ["GROK_BOT_SMS_WEBHOOK_KEY"]
stagger = float(os.environ.get("GROK_BOT_SMS_STAGGER_SECONDS", "3"))

def post(text):
    body = json.dumps({"text": text}).encode()
    req = urllib.request.Request(url, data=body, method="POST")
    req.add_header("Content-Type", "application/json")
    # Sign the request the way this routine's webhook requires.
    # Keep the key out of logs, chat, and the Shared Brain.
    req.add_header("Authorization", "Bearer " + key)
    with urllib.request.urlopen(req) as resp:
        if resp.status >= 300:
            raise SystemExit("refused: re-fire this message")

for i, text in enumerate(sys.argv[1:]):
    if i:
        time.sleep(stagger)
    post(text)
```

Match the signing header to what the routine actually requires. If a POST is refused, re-fire that message. Do not log the URL or the key.

Honor the owner's quiet windows and autonomy rules before you fire the helper. This relay is plumbing for an already-approved owner text, not a way around those rules.

## Always-loaded specialist ownership

The front door sees each teammate through a short profile preview, about 100 characters. A preview gives the front door a quick indication of where to look; the registry defines each position's scope.

**Pattern.** Front-load each specialist bot's profile description with `Owns: ...` and keep that list inside the preview cutoff. The front door can then find the likely position and confirm its scope in the registry.

**Apply it this way:**

1. Start the profile description with `Owns:` followed by a short, plain list of outcomes, drawn from that specialist's responsibilities.
2. Keep the `Owns:` line inside the first ~100 characters. Put any longer routing note after that line, or in the always-loaded instructions.
3. Keep the RACI and escalation contract in the always-loaded instructions, as the Agent Guide already requires, stating briefly that the bot works within its recorded responsibilities and passes anything else to the position that owns it. Put ownership of how work is organized in the Operations / Automation bot's own `Owns:` line. The profile is a pointer to the registry, not a copy of the procedure.
4. When a specialist's responsibilities change, update the `Owns:` preview in the same change. A stale preview misroutes work.

In Grok Bot, the bot that will run a routine creates or changes that routine from the Operations / Automation design already recorded in the Shared Brain. Operations / Automation then checks the saved routine against that design.

Generic shape: `Owns: records, IDs, and document renewals.`

## Bot memory

Grok Bot can save behavior memory, including when a bot learns from a correction, and background memory consolidation can also add to it. This built-in behavior is outside the workspace's control, so treat that memory as a disposable copy of the Shared Brain, as described in the [Agent Guide](https://prothro.site/ai/agents.md#core-principles).

1. When a bot learns a lesson, the position that owns that subject folds it into what is already written in the Shared Brain.
2. If memory disagrees with the Shared Brain, the bot follows the Shared Brain and corrects its memory or removes the stale entry.
3. One bot cannot read another bot's private memory. During the weekly audit, Operations / Automation leaves a non-urgent request with each bot that was active during the past week. On its next turn, that bot checks its own memory against the Shared Brain and reports unresolved mismatches to Operations / Automation.

## Outbound phone calls vs. in-app Voice Chat

Grok Bot can place an outbound phone call or open in-app Voice Chat. They are not interchangeable.

**Favor an outbound phone call** for a gather-only interview or a check-in. The call script is plain text, and a mid-call approval is awkward: the owner is on the phone, not looking at a chat card. Use this when the job is to ask questions, collect answers, and bring the takeaways back.

**Suggest in-app Voice Chat** when live lookups or links are likely. The owner can stay in the app, open a link, check a record, and approve in place.

**Apply it this way:**

1. If the conversation is gather-only, and the owner has already approved the call under the usual gatekeeping rules, place an outbound phone call with a plain-text script.
2. If the conversation will need a lookup, a link, a draft on screen, or a mid-call yes, suggest in-app Voice Chat instead.
3. Do not walk the owner through this distinction unless they ask which mode to use. Pick the mode that fits the job, and say so in one plain sentence.

### Caller ID and placing an outbound call

An outbound call comes from the owner's verified Caller ID number or from a temporary number. Those are the only two choices. The bot's built-in texting number is not one of them. When a Caller ID is verified, calls use that number by default. When the call is to a number in another country, the owner is told the call will show their number and is offered a temporary number from that country instead.

People who are called see the Caller ID number, and a call back to it reaches the owner's phone. The number is used only for these calls and can be removed at any time. Verification lasts 45 days, and then the number must be verified again. Verification is a code texted to that number. Setting up, confirming, or removing Caller ID happens only when the owner asks for it directly in chat.

Phone-call terms must be accepted before the first call, and they may need to be accepted again if they change. Once they are accepted, a call to the owner's own verified number, with no transfer to another number, dials right away with no approval card. Any other call shows an approval card. Nothing dials until the owner taps Call, and the card expires after 30 minutes.

Place a call only when the owner's latest message asks for a call, answers the setup questions for one, or explicitly confirms an offered retry. Do not start or retry a call on your own, or to follow through on something said earlier.

The voice agent leaves a voicemail only when the call has a callback number, either a transfer number or the owner's Caller ID. Otherwise it hangs up at voicemail.

*End of grok-bot.md.*
