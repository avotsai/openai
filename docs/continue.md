# Continue.dev

Continue reads models from config.yaml; use the generic openai provider.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Open config.yaml** — Open ~/.continue/config.yaml.
2. **Add an openai model** — Add an entry under models with provider openai and apiBase set to avots.
3. **Reload** — Save, reload Continue, pick the model.

```
models:
  - name: Claude Sonnet (avots)
    provider: openai
    model: anthropic/claude-sonnet-4.6
    apiBase: https://api.avots.ai/openai/v1
    apiKey: av_mcp_YOUR_KEY
```

(~/.continue/config.yaml — see [`examples/continue-config.yaml`](../examples/continue-config.yaml))

> provider must be openai (not anthropic). Continue can also add the avots MCP tools in the same file — see https://github.com/avotsai/avots-mcp .

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/continue
