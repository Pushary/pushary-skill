# Changelog

Two plugins ship from this directory, each with its own version: the Claude Code plugin in `.claude-plugin/` and the Codex plugin in `.codex-plugin/`. An installed plugin is updated only when its version changes.

## Claude Code plugin

### 0.2.24

- `pushary` skill 0.14.6, from 0.14.5: when Pushary says the account has no active plan, the agent passes the message on once and asks in the chat instead of retrying. A question only the approvers can answer stays with them. Setup lists every agent id, and the plan facts now say what the trial, Agent Pro, Team, the student plan and Claude Remote Control include. When you signed in to connect, the agent can keep a question open for up to 24 hours.

### 0.2.23

- A failed call from the Agent tool also closes its phone question, the same as other failed tool calls.

### 0.2.22

- On Claude Code 2.1.239 and later, a tool call that starts and then fails closes its phone question and shows as failed in your activity, the same as a call that finishes.

### 0.2.21

- The kill switch and your deny rules also stop `WebSearch` before it runs, as they already stop `WebFetch`. Nothing new is asked.
- Subagent calls are mirrored to the phone under the `Agent` name Claude Code now uses, as well as the older `Task`.

### 0.2.20

- On Claude Code 2.1.332 and later, the kill switch and your deny rules also stop the shell commands a skill runs while it loads.

### 0.2.19

- `pushary` skill 0.14.5, from 0.14.4: the night rule for taking the safe default now says it also needs no reply with `handoffAction: "stop"`, matching the guidance Pushary sends with `personNight`.

### 0.2.18

- `pushary` skill 0.14.4, from 0.14.3: when the agent takes the safe default during the person's night, it first closes the question with `cancel_question`, so the question no longer waits for them in the morning. A reply with `handoffAction: "stop"` means stop. If `cancelledByThisCall` is not true it waits once with `wait_for_answer` and follows the answer, and a question still pending means no default.

### 0.2.17

- `pushary` skill 0.14.3, from 0.14.2: when an `ask_user` reply or a `schedule_reminder` result carries `personNight`, it is night for the person and they are likely asleep. The agent does not try to wake them: it works on something else, takes the safe default and lists it, or stops with a short note, and tells them when their night ends.

### 0.2.16

- `pushary` skill 0.14.2, from 0.14.1: `ask_user` takes PDFs, recordings and a video uploaded with `prepare_attachment`, and links written as https URLs or [label](https://...) open when tapped.

### 0.2.15

- `pushary` skill 0.14.1, from 0.14.0: the Mac branch points to Branch 4 for the command line, which Branch 3 became when the Windows app branch was added.

### 0.2.14

- `pushary` skill 0.14.0, from 0.13.7: on Windows it offers the Pushary Windows app before the terminal and recognises an installed one. A client with no shell, such as Claude.ai, ChatGPT or Cowork, is sent to its connector. With no Pushary tools, the agent offers setup once in the chat at a moment that needs the user, and never installs without a yes. Plans lists Agent, Agent Pro, Team, Partner and the student offer. The Windows island is an answer surface.

### 0.2.13

- `pushary-human-in-the-loop` skill 0.1.6, from 0.1.5: a decision callback is checked with `verifyTimestampedWebhookSignature` on the `Pushary-Signature` header, which refuses a replayed callback, instead of `verifyWebhookSignature`.

### 0.2.12

- `pushary-human-in-the-loop` skill 0.1.5, from 0.1.4: a REST ask can now return `status: "unavailable"`, meaning the question was sent but Pushary could not check whether the agent was stopped. The skill says not to act and not to ask again, and to poll the returned `pollUrl`. A poll of a question that was pending at a stop, or answered after it, says `cancelled` with `handoffAction: "stop"`. A poll that returns 503 with `Retry-After` changed nothing.

### 0.2.11

- `pushary-human-in-the-loop` skill 0.1.4, from 0.1.3: the skill no longer says a REST ask that returns `status: "stopped"` sent nothing. A stop that lands after the question was sent closes that question. Either way no question is left to poll, and the agent stops the task as before.

### 0.2.10

- `pushary` skill 0.13.7, from 0.13.6, and `pushary-human-in-the-loop` skill 0.1.3, from 0.1.2: every Pushary command they give is written `npx -y pushary@latest …`, and `npx.cmd -y pushary@latest …` in PowerShell, so npm installs the CLI without stopping to ask "Ok to proceed? (y)". What an agent passes and how it reads answers are unchanged.

### 0.2.9

- `pushary` skill 0.13.6, from 0.13.5: a risky step, such as a recursive delete, a force-push or a deploy, is no longer described as deny-only on the phone. The Pushary app approves one from 1.0.66 after Face ID or the phone's passcode. The lock screen, an older app and a workspace that requires the keyboard for risky steps still offer only deny and `defer` ("Handle on your machine"). What an agent passes and how it reads `defer` are unchanged.

### 0.2.8

- `pushary` skill 0.13.5, from 0.13.4: on a `select` question, agents pass `allowOther: true` unless their options cover every answer, so you can type your own reply instead of picking the closest option. The Other box shows on the pushary.com decision page and in the Android app from 1.0.64; the iOS app gets it with 1.0.65. Other places you answer show the options as before.

### 0.2.7

- The plugin runs the Pushary hook before MCP tools (`mcp__.*`) and before `WebFetch`, `Task` and `Agent`, as `npx pushary@latest setup` does. The kill switch and standing denies now stop those calls in bypass, auto and allowlist mode too, and an approval route can hold an MCP call.
- That coverage has a cost: every MCP, `WebFetch`, `Task` and `Agent` call now starts the hook through `npx`, which adds about 2 seconds per call when npx has the package cached and about 8 seconds when it does not. The `WebFetch`, `Task` and `Agent` entry has a 30 second timeout: it only refuses and never waits for you, and 30 seconds leaves room for a cold `npx` start, which happens on the first call after each CLI release. A hook that runs out of time lets the call through, so a shorter timeout could skip the kill switch on that call. The MCP entry keeps 600 seconds, because an approval route can hold an MCP call.
- The plugin carries only the `pushary` and `pushary-human-in-the-loop` skills. The Hermes, ChatGPT and Cowork skills in `skills/` are for those hosts and no longer load in Claude Code. The Cowork one says questions close after 10 minutes, which is not true for a Claude Code key.
- `pushary` skill 0.13.4, from 0.13.1: one `ask_user` or `wait_for_answer` call waits at most 48 seconds; "call me if you get stuck" is asked with `ask_user`, and Pushary phones only when the reply includes `phoneCall`; the agent tells you when a call rings in your own time (`ringsAtLocal`), not the UTC `ringsAt`; a machine with no phone pairs with `npx pushary@latest pair`, run in the background.
- `pushary-human-in-the-loop` skill 0.1.2, from 0.1.0: MCP calls wait at most 48 seconds and REST waits 55; an agent runs setup in the background and keeps it running while the phone pairs.

## Codex plugin

### 0.1.31

- `pushary-phone-calls` skill 0.1.2, from 0.1.1: OpenCode is in the list of agents Pushary calls for.

### 0.1.30

- `pushary-phone-calls` skill 0.1.1, from 0.1.0: when a call is about one exact command, it reads the command and then the agent's own question, if that has at most 30 words and 220 characters, so the agent puts what the command changes in the question. When a Pushary hook already asks before commands, the agent does not ask first, so one command does not ring you twice. A choice with a recommended option rings only once by default. A missed call can pass on that option only if you turned that on and the agent said the question can go on without you. The skill says which OpenCode approvals end too soon for a call: those from a Pushary CLI older than 1.9.406.

### 0.1.29

- `pushary-chatgpt` skill 0.3.9, from 0.3.8: when no phone can be reached, the agent tells the user to open the Pushary app, sign in with the same account and turn on notifications. The download link is for people who do not have the app yet.
- `pushary-cowork` skill 0.7.8, from 0.7.7: setup starts from Pushary in the Claude directory, and a missing connector is turned on with + in the message box. Cowork plugin 0.2.13 carries it.

### 0.1.28

- New `pushary-phone-calls` skill: say "call me if you get stuck" and the agent turns calls on with you, asks a question that makes sense read aloud, and waits for your spoken answer. It promises a call only when Pushary has planned one, and it never agrees to calls for you.

### 0.1.27

- `pushary` skill 0.14.6, from 0.14.5: when Pushary says the account has no active plan, the agent passes the message on once and asks in the chat instead of retrying. A question only the approvers can answer stays with them. Setup lists every agent id, and the plan facts now say what the trial, Agent Pro, Team, the student plan and Claude Remote Control include. When you signed in to connect, the agent can keep a question open for up to 24 hours.
- `pushary-chatgpt` skill 0.3.8, from 0.3.7: when the user is away or the run is scheduled, the agent can keep a question open for up to 24 hours, and it checks `list_questions` before it asks again. When the `pushary` skill is also installed, the agent uses that one.
- `pushary-cowork` skill 0.7.7, from 0.7.6: the same longer questions, and when Pushary says the account has no active plan, the agent passes the message on once and asks in the chat. When the `pushary` skill is also installed, the agent uses that one. Cowork plugin 0.2.12 carries it.
- `airops-review-approval` and `peec-publish-approval` skills 0.1.1: when Pushary is missing, has no active plan or cannot reach your phone, the agent says why, offers setup once if it is missing, and publishes or submits nothing without your answer. Peec accepts a yes in the chat only when Pushary sent that question there.

### 0.1.26

- New `airops-review-approval` skill: asks on your phone about an AirOps Playbook waiting for Human Review and submits your decision. It is only used when you ask for that and the AirOps MCP server is connected.

### 0.1.25

- New `peec-publish-approval` skill: asks on your phone before a Peec AI content update goes live on WordPress. It is only used when you ask for that and the Peec AI MCP server is connected.

### 0.1.24

- `pushary-chatgpt` skill 0.3.7, from 0.3.6: while a question is pending, the agent says it is waiting and gives "check my Pushary answer" only for when it has stopped, then writes nothing between polls. Custom instructions that ask for Pushary count as asking to be reached on the phone.
- `pushary-cowork` skill 0.7.6, from 0.7.5: the same waiting line and quiet polls in Cowork. Cowork plugin 0.2.11 carries it.

### 0.1.23

- `pushary-chatgpt` skill 0.3.6, from 0.3.5: when a Pushary reply (`ask_user`, `wait_for_answer` or `list_questions`) says `requesterMayAnswer: false`, the agent tells the user "This went to the approvers to answer. Come back later and say 'check my Pushary answer' to see if they have.", naming `routedTo` when given, and never tells them to answer or approve that question on their phone or in Pushary. It never cancels that question or acts on an answer given in chat, and a new question waits until it closes. When it expires, the agent asks once more through `ask_user` with `openForMinutes`, so it goes back to the approvers, instead of asking in the chat, acts on that answer if it comes back answered, and otherwise stops asking: it tells the user the question closed before the approvers answered and nothing was approved if it expired, was cancelled or is missing, or that Pushary could not read it if it is unavailable; it never re-asks a re-ask. A routed reply with status `notified` or `terminal` also stays live. A routed question that reaches no phone or runs under Alert only (`notify_only`) stays with the approvers too, and the agent never shows `answerUrl` for any routed question.
- `pushary-cowork` skill 0.7.5, from 0.7.4: the same in Cowork, apart from the ChatGPT-only rules for a question that reached no phone and for `answerUrl`. Cowork plugin 0.2.10 carries it; the copy the CLI bundles ships with the next CLI release.

### 0.1.22

- `pushary-chatgpt` skill 0.3.5, from 0.3.4: the one second check after the user changes topic is the one exception to keep waiting, the question stays open on the phone and is checked again whenever the user says the phrase, and a request that needs a new question cancels this one first.
- `pushary-cowork` skill 0.7.4, from 0.7.3: the same in Cowork.

### 0.1.21

- `pushary-chatgpt` skill 0.3.4, from 0.3.3: while a question is pending, the agent tells the user once to come back and say "check my Pushary answer", the phrase the phone app also shows, and asks no other question until this one is answered or closed. If the user says something else on their next turn, it checks for the answer once, for one second, then carries on.
- `pushary-cowork` skill 0.7.3, from 0.7.2: the same line and the same one second check in Cowork.

### 0.1.20

- `pushary-chatgpt` skill 0.3.3, from 0.3.2: no progress pushes such as "checking" or a new ETA, and questions the user can answer with one tap (`confirm` or `select`), not `input` asking them to read their screen.

### 0.1.19

- `pushary` skill 0.14.5, from 0.14.4: the night rule for taking the safe default now says it also needs no reply with `handoffAction: "stop"`, matching the guidance Pushary sends with `personNight`.

### 0.1.18

- `pushary` skill 0.14.4, from 0.14.3: when the agent takes the safe default during the person's night, it first closes the question with `cancel_question`, so the question no longer waits for them in the morning. A reply with `handoffAction: "stop"` means stop. If `cancelledByThisCall` is not true it waits once with `wait_for_answer` and follows the answer, and a question still pending means no default.

### 0.1.17

- `pushary` skill 0.14.3, from 0.14.2: when an `ask_user` reply or a `schedule_reminder` result carries `personNight`, it is night for the person and they are likely asleep. The agent does not try to wake them: it works on something else, takes the safe default and lists it, or stops with a short note, and tells them when their night ends.

### 0.1.16

- `pushary` skill 0.14.2, from 0.14.1: `ask_user` takes PDFs, recordings and a video uploaded with `prepare_attachment`, and links written as https URLs or [label](https://...) open when tapped.

### 0.1.15

- `pushary` skill 0.14.1, from 0.14.0: the Mac branch points to Branch 4 for the command line, which Branch 3 became when the Windows app branch was added.

### 0.1.14

- `pushary` skill 0.14.0, from 0.13.7: on Windows it offers the Pushary Windows app before the terminal and recognises an installed one. A client with no shell, such as Claude.ai, ChatGPT or Cowork, is sent to its connector. With no Pushary tools, the agent offers setup once in the chat at a moment that needs the user, and never installs without a yes. Plans lists Agent, Agent Pro, Team, Partner and the student offer. The Windows island is an answer surface.

### 0.1.13

- `pushary-cowork` skill 0.7.2, from 0.7.1: standing instructions go under Settings > Your Claude > Instructions, where Claude moved them, with Settings > Cowork > Global instructions named for older Claude apps.

### 0.1.12

- `pushary-human-in-the-loop` skill 0.1.6, from 0.1.5: a decision callback is checked with `verifyTimestampedWebhookSignature` on the `Pushary-Signature` header, which refuses a replayed callback, instead of `verifyWebhookSignature`.

### 0.1.11

- `pushary-human-in-the-loop` skill 0.1.5, from 0.1.4: a REST ask can now return `status: "unavailable"`, meaning the question was sent but Pushary could not check whether the agent was stopped. The skill says not to act and not to ask again, and to poll the returned `pollUrl`. A poll of a question that was pending at a stop, or answered after it, says `cancelled` with `handoffAction: "stop"`. A poll that returns 503 with `Retry-After` changed nothing.

### 0.1.10

- `hermes` skill 0.9.3, from 0.9.2: its description says questions arrive as push notifications instead of "web push". What an agent passes and how it reads answers are unchanged.

### 0.1.9

- `pushary-human-in-the-loop` skill 0.1.4, from 0.1.3: the skill no longer says a REST ask that returns `status: "stopped"` sent nothing. A stop that lands after the question was sent closes that question. Either way no question is left to poll, and the agent stops the task as before.

### 0.1.8

- `pushary` skill 0.13.7, from 0.13.6, `pushary-human-in-the-loop` skill 0.1.3, from 0.1.2, and `hermes` 0.9.2, from 0.9.1: every Pushary command they give is written `npx -y pushary@latest …`, and `npx.cmd -y pushary@latest …` in PowerShell, so npm installs the CLI without stopping to ask "Ok to proceed? (y)". What an agent passes and how it reads answers are unchanged.

### 0.1.7

- `pushary` skill 0.13.6, from 0.13.5: a risky step, such as a recursive delete, a force-push or a deploy, is no longer described as deny-only on the phone. The Pushary app approves one from 1.0.66 after Face ID or the phone's passcode. The lock screen, an older app and a workspace that requires the keyboard for risky steps still offer only deny and `defer` ("Handle on your machine"). What an agent passes and how it reads `defer` are unchanged.

### 0.1.6

- `pushary` skill 0.13.5, from 0.13.4: on a `select` question, agents pass `allowOther: true` unless their options cover every answer, so you can type your own reply instead of picking the closest option. The Other box shows on the pushary.com decision page and in the Android app from 1.0.64; the iOS app gets it with 1.0.65. Other places you answer show the options as before.

### 0.1.5

- `pushary` skill 0.13.4, from 0.13.0:
  - One `ask_user` or `wait_for_answer` call waits at most 48 seconds. It said 55.
  - "Call me if you get stuck" is asked with `ask_user`. Pushary phones only when the reply includes `phoneCall`, and the agent does not promise a call otherwise. It tells you when the call rings in your own time (`ringsAtLocal`), not the UTC `ringsAt`.
  - The agent follows the steps `pushary status` prints for each `status --json` exit code, and pairs a computer that has a working key but no phone with `npx pushary@latest pair`, run in the background.
  - Setup's `--agents` list names every agent id setup accepts, and an agent the Mac app connected is connected in the Mac app.
  - `sent: 0` or a `suppressed` reason means no device got the push, so the agent does not say it notified you. A reminder body over 180 characters fails the call.
  - An approval the run cannot continue without is still asked after three pushes, wherever you are.
  - A Partner customer can answer in the Mac notch once they connect the Mac from their phone.
- `pushary-human-in-the-loop` skill 0.1.2, from 0.1.0: MCP calls wait at most 48 seconds and REST waits 55; an agent runs setup in the background and keeps it running while the phone pairs.
- `pushary-chatgpt` 0.3.2, `pushary-cowork` 0.7.1, `hermes` 0.9.1 and `SKILL-LITE.md` 0.7.1: When away (`push_first`) still sends the agent's questions to the phone and lets only hook approvals skip it while you are at the computer, and a Partner customer can answer in the Mac notch once they connect the Mac from their phone. The ChatGPT skill also gives the 48 second wait, and the Hermes skill keeps notification bodies under the 180 characters the phone shows.
