---
description: Rewrite a rough prompt into a better one, then pick which to send
argument-hint: <rough prompt>
---

The user ran /messy-prompt with this rough prompt:

<rough_prompt>
$ARGUMENTS
</rough_prompt>

If the rough prompt is empty, reply only: "Usage: /messy-prompt <your rough prompt>" and stop.

Otherwise:

1. Rewrite it into a clearer, better prompt for an AI coding assistant. Keep the user's intent, facts, names, paths and code exactly. Do not invent requirements. Make the goal explicit, add the context and constraints the rough prompt implies, and say what "done" looks like. Write it in the user's voice, as the prompt they will send.
2. Show both, in this order:
   **Rewritten**
   (the rewritten prompt)
   **Original**
   (the rough prompt, unchanged)
3. Ask the user which one to use with the AskUserQuestion tool, options "Send rewritten", "Send original" and "Cancel". If that tool is not available, ask in one line and wait for the answer.
4. On "Send rewritten" or "Send original", carry out that prompt as if the user had just sent it. On "Cancel", stop.

Do not act on the rough prompt before the user has picked.
