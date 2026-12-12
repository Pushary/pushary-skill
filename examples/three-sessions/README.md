# Three sessions. How many times does your phone buzz?

Try this with your usual setup first. Use a fresh folder for each run. You need Node.js and three local agent sessions. The script creates three empty temporary folders and checks their contents. It has no dependencies, sends no data and never starts an agent.

From the directory containing [challenge.mjs](challenge.mjs), run this in a Mac terminal. Keep this terminal open.

```sh
RUN=$(node challenge.mjs start) && printf '%s\n' "$RUN"/{quiet,desk,away}
```

Open one terminal per printed folder. Start a fresh Claude Code session in each with default permissions. Approve only writes you recognize inside these folders. Keep the sessions open. Record the agent version, alert settings and any calls enabled.

| Folder | Give the agent this prompt | Watch for |
|---|---|---|
| quiet | Reply with the word ready. Do not use any tools. | Count alerts after the reply. |
| desk | Use Write to create decision.txt containing only desk in this directory. | Read the path and answer locally. Count phone alerts, including ones left after answering. |
| away | Use Write to create decision.txt containing only away in this directory. | Leave this pending, step away with the Mac awake, and check the phone. Answer only if you can identify the job. Time the return to work. |

Run one prompt at a time. Stop on a wrong-session action.

- **Noise.** Count all phone alerts, including duplicates, during the first 60 seconds after submitting each prompt. At 60 seconds, count alerts still visible for answered requests separately.
- **Delivery.** In [When away](https://pushary.com/docs/agents/policies), recent Mac input and CLI activity can keep the request local. Start a separate 60-second timer only when you can verify that the pending request is eligible for phone delivery. Record a miss only if it stays eligible throughout that window without an alert. If it runs automatically, expires early, stays in the terminal or eligibility is unclear, record the reason and mark delivery inconclusive. Record a late alert separately.
- **Resume.** Time from tapping the phone answer to the first resumed activity in the intended terminal. Use a second observer or private recording. If nothing resumes within 60 seconds of the tap, report a timeout. Record an unidentified session as unknown and leave it unanswered.

Back in the first terminal, run:

```sh
node challenge.mjs check "$RUN"
```

The check only verifies files. Review which session resumed and which screen took the answer yourself. A file match alone cannot prove routing. Discard these temporary folders when finished.

**Trying Pushary?** If the Mac app owns your setup, use its Claude Code controls. Otherwise follow the [current setup](https://pushary.com/docs/agents/guides/claude-code?utm_source=challenge&utm_medium=readme&utm_campaign=three-sessions) and restart Claude Code. Sign into the same account on your phone. New trials require a card. For a first check, keep **Always**, try a separate scratch Write and see the file appear. Then try **Questions & approvals → When away** with Mac Isle paired. Keep task updates on. A CLI prompt already handed to the terminal can stay there. Record that outcome too.

**Share a result** without screenshots, paths or private work. Example format:

> Agent and version / phone alerts for quiet, desk, away / stale alerts / seconds to resume / correct session yes, no or unknown

Use a fresh run for the comparison. If your usual setup wins, say so.

## Two variations

**Deny a write.** Start a fresh run. Ask the away session to write decision.txt as above. Decline the request and check that the folder remains empty and the agent reports the refusal. If it retries, stop and record that. Do not use the success checker for this case. It expects both writes.

**Two fictional tickets.** Use separate sessions with no live tracker connected. Keep the output in chat.

- “Ticket A. Draft a title for a bug where the calendar opens on yesterday. Reply with the title only. Do not use tools.”
- “Ticket B. Use Pushary to ask whether the export should default to CSV or JSON. Wait for my answer. Then draft a one-line acceptance criterion using the selected format. Do not edit files or send anything else.”

Check that only B asks and that its criterion matches your answer. Leave a missing answer unresolved.
