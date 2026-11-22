import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Choice } from '../types'

const pending = atom({ plugin: 'messy-prompt', key: 'pending' } as const, null)

const SYSTEM = `You rewrite a user's rough prompt for an AI coding assistant into a clearer, better prompt.
Keep the user's intent, facts, names, paths and code exactly. Do not invent requirements.
Make the goal explicit, add the context and constraints the rough prompt implies, and say what "done" looks like.
Write it in the user's voice, as the prompt they will send. Reply with the rewritten prompt only: no preamble, no quotes.`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'messy-prompt',
      description: 'Rewrite a rough prompt into a better one, then pick which to send',
      argumentHint: '<rough prompt>',
    })

    return next(e)
  })

  on('command.run', { command: 'messy-prompt' }, async ($, e) => {
    const original = e.args.trim()
    if (!original) return { text: 'Usage: /messy-prompt <your rough prompt>' }

    $.ui.status('Rewriting prompt…')
    const reply = await $.model.complete({ model: 'sonnet', system: SYSTEM, prompt: original, maxTokens: 2048 })
    $.ui.status(undefined)

    if (!reply.isAnswered || !reply.text.trim()) {
      return { text: `Could not rewrite the prompt (${reply.isAnswered ? 'empty reply' : reply.reason}).` }
    }

    const choice: Choice = { original, rewritten: reply.text.trim() }
    await update($, pending, () => choice)

    return { text: 'Rewritten. Pick a version above the prompt box.' }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const choice = await read($, pending)
    if (!choice) return next(e)

    const { Box, Button, Text } = $.ui.resolve(e)
    const send = async (text: string) => {
      await update($, pending, () => null)
      void $.prompt.submit({ text })
    }

    return (
      <Box flexDirection="column" borderStyle="round" paddingX={1}>
        <Text bold>Rewritten</Text>
        <Text>{choice.rewritten}</Text>
        <Text dimColor>Original: {choice.original}</Text>
        <Box>
          <Button key="rewritten" label="Send rewritten" onPress={() => send(choice.rewritten)} />
          <Button key="original" label="Send original" onPress={() => send(choice.original)} />
          <Button key="cancel" label="Cancel" onPress={() => update($, pending, () => null)} />
        </Box>
      </Box>
    )
  })
}
