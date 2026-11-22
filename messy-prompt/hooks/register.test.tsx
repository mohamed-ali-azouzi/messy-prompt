import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'messy-prompt',
  component: 'AbovePrompt',
  props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 20 },
} as const

test('rewrites, shows both versions, sends the picked one', async ($, on) => {
  const sent: string[] = []
  on('command.register', () => ({ value: { command: 'messy-prompt' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('model.complete', () => ({ value: { isAnswered: true, text: 'Clear prompt', usage: {} } }) as never)
  on('ui.status', () => ({ value: undefined }) as never)
  on('prompt.submit', (_, e) => {
    sent.push(e.text)
    return { text: e.text } as never
  })

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const run = await $.command.run({ command: 'messy-prompt', args: 'fix bug pls' })
  expect(run.text).toBe('Rewritten. Pick a version above the prompt box.')

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect(await ui.find({ type: 'Text', text: /Clear prompt/ })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /fix bug pls/ })).toBeDefined()
    await ui.unmount()
  }

  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  await ui.press({ key: 'rewritten' })
  await ui.unmount()
  expect(sent).toEqual(['Clear prompt'])
})

test('an empty prompt gets usage, no model call', async ($, on) => {
  on('model.complete', () => {
    throw new Error('should not call the model')
  })

  const run = await $.command.run({ command: 'messy-prompt', args: '   ' })
  expect(run.text).toBe('Usage: /messy-prompt <your rough prompt>')
})
