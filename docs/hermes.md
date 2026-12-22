# Hermes

Hermes works with any OpenAI-compatible API. Point it at avots with a base URL, key and model.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-5.6`.

## Setup

1. Run hermes model and pick Custom endpoint.
2. Enter https://api.avots.ai/openai/v1 as the API base URL and av_mcp_YOUR_KEY as the API key.
3. Enter anthropic/claude-sonnet-5.6 as the model name.

Or write the same settings to ~/.hermes/config.yaml yourself:

```
model:
  provider: custom
  default: anthropic/claude-sonnet-5.6
  base_url: https://api.avots.ai/openai/v1
  api_key: av_mcp_YOUR_KEY
```

(~/.hermes/config.yaml, see [`examples/hermes.yaml`](../examples/hermes.yaml))

> Hermes Agent reads the endpoint and the model from config.yaml, not from .env. Community desktop builds have their own settings screen; the base URL, key and model id are the same there.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-5.6.

## More

Web guide (14 languages): https://avots.ai/openai/hermes
