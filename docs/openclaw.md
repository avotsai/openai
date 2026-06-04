# openclaw

openclaw supports OpenAI-compatible providers in openclaw.json.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Edit openclaw.json** — Open ~/.openclaw/openclaw.json and add a provider under models.providers.
2. **Set the key** — export AVOTS_API_KEY=av_mcp_YOUR_KEY and reference it as ${AVOTS_API_KEY}.
3. **Default model** — Set agents.defaults.model.primary to avots/claude-sonnet-4.6.

```
{
  agents: { defaults: { model: { primary: "avots/claude-sonnet-4.6" } } },
  models: {
    providers: {
      avots: {
        baseUrl: "https://api.avots.ai/openai/v1",
        apiKey: "${AVOTS_API_KEY}",
        api: "openai-completions",
        models: [ { id: "anthropic/claude-sonnet-4.6", name: "Claude Sonnet 4.6" } ]
      }
    }
  }
}
```

(~/.openclaw/openclaw.json — see [`examples/openclaw.json`](../examples/openclaw.json))

> openclaw can wire the avots MCP **tools** server in the SAME openclaw.json (one key, chat + tools) — see https://github.com/avotsai/avots-mcp .

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/openclaw
