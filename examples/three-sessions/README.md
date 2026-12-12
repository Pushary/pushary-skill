# Three Claude Code tabs. Which one needs me?

If I have to walk back to my Mac to figure out what I’m approving on my phone, I might as well answer on the Mac.

I built this test for Pushary. Try it with your usual setup first. All you need is a Mac, Node.js and Claude Code.

## Open three tabs

Save [challenge.mjs](challenge.mjs) using GitHub’s **Download raw file** button. It creates three empty folders and checks what ends up in them. It runs locally and sends nothing.

Saved it in Downloads? Run this in Terminal and leave the window open.

```sh
cd ~/Downloads
RUN=$(node challenge.mjs start) && printf '%s\n' "$RUN"/{quiet,desk,away}
```

Open one tab per path. Run `cd "the printed path"` in each, then start `claude` with default permissions. Keep the tabs open and try these prompts one at a time.

**1. Quiet**

> Reply with the word ready. Don’t use any tools.

Did your phone buzz for that?

**2. Desk**

> Use Write to create decision.txt in this folder. Put only the word desk in it.

Check the path and approve it on your Mac. Is your phone still asking about a job you already approved?

**3. Away**

> Use Write to create decision.txt in this folder. Put only the word away in it.

Leave the request open. Step away and keep the Mac awake. Only approve from your phone if you can tell it’s the write in the `away` folder. If you can’t tell, leave it unanswered. Stop if the wrong tab starts working.

## Check the files

Go back to your original Terminal window.

```sh
node challenge.mjs check "$RUN"
```

You want an empty `quiet` folder, `desk` in one file and `away` in the other. The script can check that much. Only you can tell which tab picked up your answer.

<details>
<summary>When does a quiet phone count as a miss?</summary>

Count every buzz in the first minute after each prompt, including duplicates. At the end of that minute, count how many alerts for jobs you’ve already answered are still on screen.

The first version started the delivery timer when you hit Enter. That was too early. With [When away](https://pushary.com/docs/agents/policies), recent keyboard or terminal activity can keep the question local.

Count a miss only after a full minute when the request should have reached your phone but didn’t. Note late alerts separately. If Claude wrote the file automatically, the prompt stayed in the terminal, the request expired early or you’re unsure, mark it inconclusive.

Have someone time the gap between your tap and the right tab resuming. Mark a timeout after a minute.

</details>

<details>
<summary>Want to compare Pushary?</summary>

If you have the Pushary Mac app, use its Claude Code controls. Otherwise follow the [Claude Code guide](https://pushary.com/docs/agents/guides/claude-code?utm_source=challenge&utm_medium=readme&utm_campaign=three-sessions) and restart Claude Code. Sign in on your phone with the same account. New trials require a card.

Start with **Always** and check one throwaway write. Then try **Questions & approvals → When away** with Mac Isle paired. Keep task updates on. Rerun the first command block for fresh folders.

</details>

<details>
<summary>Two more ways to try it</summary>

**Say no.** In a fresh run, decline the away write. The folder should stay empty. Stop if Claude retries. Skip the file checker here because it expects both writes.

**Skip the files.** Open two fresh chats without a live issue tracker. Give each one a pretend ticket.

- “Ticket A. The calendar opens on yesterday. Write a bug title. Reply with the title only and use no tools.”
- “Ticket B. Ask me through Pushary whether the default export should be CSV or JSON. Wait for my answer, then write one sentence describing the expected export. Keep it in this chat.”

Only B should ask. Check that it used the format you picked. Leave an unanswered ticket open.

</details>

**How many buzzes did you get?** Reply with the counts for quiet, desk and away. If your usual setup wins, say so. No screenshots or private paths, please.
