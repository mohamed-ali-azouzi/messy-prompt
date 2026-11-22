export type Choice = { original: string; rewritten: string }

declare module 'claude-code' {
  interface PluginState {
    'messy-prompt': { pending: Choice | null }
  }
}
