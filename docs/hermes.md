# Hermes

Hermes works with any OpenAI-compatible API. Point it at avots with a base URL, key and model.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Open settings** — In the CLI run hermes model and pick Custom Endpoint, or open Settings in desktop builds.
2. **Set base URL and key** — Use https://api.avots.ai/openai/v1 and av_mcp_YOUR_KEY. On .env builds use BASE_URL and OPENAI_API_KEY.
3. **Pick a model** — Set the model to anthropic/claude-sonnet-4.6.

```
BASE_URL=https://api.avots.ai/openai/v1
OPENAI_API_KEY=av_mcp_YOUR_KEY
MODEL=anthropic/claude-sonnet-4.6
```

(Hermes · .env — see [`examples/hermes.env`](../examples/hermes.env))

> Field names vary by build (BASE_URL vs API Endpoint); the constants are the avots base URL, your key and the model id.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/hermes
