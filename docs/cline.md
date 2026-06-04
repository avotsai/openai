# Cline

Cline (VS Code agent) has a built-in OpenAI Compatible provider.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Open settings** — Click the gear icon in the Cline panel and find the API Provider dropdown.
2. **Choose OpenAI Compatible** — Paste https://api.avots.ai/openai/v1 as Base URL and av_mcp_YOUR_KEY as API Key.
3. **Enter a model** — Type anthropic/claude-sonnet-4.6 in the Model field (free text, no auto-discovery).

```
API Provider: OpenAI Compatible
Base URL:     https://api.avots.ai/openai/v1
API Key:      av_mcp_YOUR_KEY
Model:        anthropic/claude-sonnet-4.6
```

(Cline · API Provider)

> For agent tool use, pick a model with function calling. Cline also speaks MCP — see https://github.com/avotsai/avots-mcp .

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/cline
