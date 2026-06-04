# LibreChat

LibreChat reads custom OpenAI-compatible providers from librechat.yaml.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Edit librechat.yaml** — Add a custom endpoint under endpoints.custom with the avots base URL and key.
2. **Put the key in .env** — Add AVOTS_API_KEY=av_mcp_YOUR_KEY and reference it as ${AVOTS_API_KEY}.
3. **Restart** — Restart LibreChat and pick avots as the endpoint. Set models.fetch: true to auto-list models.

```
endpoints:
  custom:
    - name: "avots"
      apiKey: "${AVOTS_API_KEY}"
      baseURL: "https://api.avots.ai/openai/v1"
      models:
        default: ["anthropic/claude-sonnet-4.6"]
        fetch: true
      modelDisplayLabel: "avots"
```

(librechat.yaml — see [`examples/librechat.yaml`](../examples/librechat.yaml))

> LibreChat can also add the avots MCP **tools** server in the same file — see https://github.com/avotsai/avots-mcp .

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/librechat
