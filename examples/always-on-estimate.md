# Ask the owner about a draft estimate

This example uses a fictional thermostat estimate. The assistant records the owner’s decision in the task. Customer messages, payments and scheduling are outside the example. Pair your phone with your own Pushary account and check the permitted tools on the host. [Pushary setup](https://pushary.com/docs/agents/start-here) · [Try the phone prompt in a browser](https://pushary.com/try)

## ChatGPT Dots and Claude Duet

Install [Pushary in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6abc2ebca100819198c8619e9a697ee3) for Dots, or [connect Pushary to Claude](https://pushary.com/docs/agents/guides/claude-desktop) for Duet. Use an account with access to the host. Open a new task with the connected plugin enabled. Paste this assignment there.

```text
Run one draft review five minutes from now. Keep this task open for the result.
Use only this fictional estimate: DEMO-42, revision 1, thermostat replacement,
USD 185 total, USD 150 owner review threshold. Work only in this task.

When the review runs, ask me through Pushary whether to mark this revision
ready for owner follow-up. Use ask_user with type "confirm" and openForMinutes
1440, so I can answer for 24 hours. Include the ID, revision, currency and
total in the question. Use agentName "ChatGPT Dots - Estimate review" in Dots
or "Claude Duet - Estimate review" in Duet. Save the correlationId Pushary
returns in this task. If the same decision is already open in the host, keep
its existing prompt. If Pushary returns pending, use that saved correlation ID
and follow its handoff or wait instructions. On a later run, read the answer
with wait_for_answer and the saved ID, or with list_questions.

Record "ready for owner follow-up" only for an answered yes, "needs changes"
for no, or "held" if there is no answer. Include the ID and revision. Leave
the estimate as a draft. Do not send email, collect payment or schedule work.
```

Check that the host displays a future run. Leave the chat before it starts and answer **No** on your phone. Return to the *original* task and look for **DEMO-42, revision 1, needs changes**. A setup ping alone only proves delivery. If the host asks you to return or approve a connector tool, record that step when evaluating it for unattended work. [Dot tasks](https://learn.chatgpt.com/docs/dots/tasks-and-memory) · [Duet availability](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)

## Poke Kitchen recipe

[Open Review Draft Estimates via Phone in Poke](https://poke.com/r/z7dkvcLdKKG). Connect your own Pushary account when prompted. Start with the fictional estimate in the prefilled message and look for the result in that conversation.

To make your own version in [Kitchen](https://poke.com/kitchen), add the remote MCP integration at `https://pushary.com/api/mcp/mcp` with OAuth. Leave credential sharing off and select Pushary as required for the recipe. [Poke’s recipe fields](https://poke.com/docs/creating-recipes)

| Kitchen field | Value |
|---|---|
| Name | Review a draft estimate on my phone |
| Description | Get one phone question when a draft exceeds your threshold. The answer updates the draft’s review status in Poke. |
| Onboarding context | Use the installer’s connected Pushary account. Ask for the estimate ID, revision, total, currency and threshold when missing. Above the threshold, use Pushary ask_user once with type confirm and agentName “Poke - Estimate review”. Include the estimate ID, revision and total. Follow the returned handoff or wait on the same correlation ID. A yes marks only this revision ready for owner follow-up. A no marks it needs changes. An unanswered request stays held. At or below the threshold, record within threshold. Keep the result in Poke and keep customer details out of the phone question. |
| Prefilled first message | Review my fictional estimate DEMO-42, revision 1, for a thermostat replacement. Total USD 185, review threshold USD 150. Keep the estimate as a draft. |

Test from the installer’s account and confirm that the original Poke conversation records their answer.

## AnyModelBot

In **Apps & skills**, add a custom remote MCP connection using this configuration. Choose the OAuth sign-in method explicitly. With a bare URL, AnyModelBot can discover Pushary’s tools anonymously and save the connection without authentication. [Connection detection in AnyModelBot 0.1.53](https://github.com/modelflare-ai/AnyModelBot/blob/554c8f418fc7db9a3798b9a4517e6f80ce7b0e67/src/tools/apps/service.ts#L1078-L1093)

```json
{
  "mcpServers": {
    "pushary": {
      "type": "http",
      "url": "https://pushary.com/api/mcp/mcp",
      "oauth": true
    }
  }
}
```

Sign in with your paired Pushary account. Grant the test bot access to `ask_user` and `wait_for_answer`. When the bot calls `ask_user`, approve that call in AnyModelBot before leaving the chat. Version 0.1.53 requests fresh local approval for each Pushary question. Once you answer on your phone, the bot can read the answer through `wait_for_answer`. This extra local step matters when choosing a job that runs while you are away. [AnyModelBot approval rules](https://github.com/modelflare-ai/AnyModelBot/blob/554c8f418fc7db9a3798b9a4517e6f80ce7b0e67/src/tools/apps/service.ts#L1416-L1425)

Import the [estimate-review skill folder](https://github.com/Pushary/pushary-skill/tree/main/examples/estimate-review) into that bot from its GitHub URL. For a local ZIP import, place [SKILL.md](estimate-review/SKILL.md) at the root of the archive and select **Bot settings → Skills → Import ZIP**. Run the sample at the end of the skill, answer **No** and check the draft status in the bot’s conversation. [AnyModelBot’s skill installation guide](https://github.com/modelflare-ai/AnyModelBot/blob/master/docs/skills_en.md#import)
