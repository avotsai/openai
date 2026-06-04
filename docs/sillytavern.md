# SillyTavern

SillyTavern speaks the OpenAI Chat Completion format via its custom source.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Open the API panel** — Set API to Chat Completion.
2. **Pick the custom source** — Set Chat Completion Source to Custom (OpenAI-compatible).
3. **Paste endpoint and key** — Custom Endpoint: https://api.avots.ai/openai/v1  ·  Custom API Key: av_mcp_YOUR_KEY  ·  Model: anthropic/claude-sonnet-4.6

```
Chat Completion Source:     Custom (OpenAI-compatible)
Custom Endpoint (Base URL): https://api.avots.ai/openai/v1
Custom API Key:             av_mcp_YOUR_KEY
Model:                      anthropic/claude-sonnet-4.6
```

(SillyTavern · Chat Completion)

> Keep /v1 on the URL but do not append /chat/completions — SillyTavern adds it. If a status check falsely fails, enable "Bypass API status check".

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/sillytavern
