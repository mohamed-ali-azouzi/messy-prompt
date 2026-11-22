# messy-prompt

A Claude Code mod. Type `/messy-prompt <your rough prompt>` and it rewrites the prompt into a clearer one, then shows the rewritten version and your original above the prompt box with three buttons: **Send rewritten**, **Send original** and **Cancel**.

## Install (any computer with Claude Code)

```
claude plugin marketplace add mohamed-ali-azouzi/messy-prompt
claude plugin install messy-prompt@local-plugins
```

This repository is private: the computer needs GitHub access to it (`gh auth login` or a git credential).

## Use it on the web (claude.ai/code)

Web sessions run in the cloud and only load plugins that the opened repository turns on. Add this to that repository's `.claude/settings.json` and commit it:

```json
{
  "extraKnownMarketplaces": {
    "local-plugins": { "source": { "source": "github", "repo": "mohamed-ali-azouzi/messy-prompt" } }
  },
  "enabledPlugins": { "messy-prompt@local-plugins": true }
}
```

This repository already does that for itself, so opening it on the web is a quick test.

## Files

- `.claude-plugin/marketplace.json`: the marketplace listing
- `messy-prompt/`: the plugin (`hooks/register.tsx` holds the command, the model call and the band with the buttons)
