# Chatbox

Chatbox can add a custom OpenAI-compatible provider. One detail: the host has no /v1.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Add a custom provider** — Settings → Model Provider → Add → OpenAI API compatible.
2. **Set host and key** — API Host: https://api.avots.ai/openai (NO /v1), leave API Path blank, API Key av_mcp_YOUR_KEY.
3. **Add a model** — Add anthropic/claude-sonnet-4.6 by hand, then Check.

```
Provider type: OpenAI API compatible
Name:          avots
API Host:      https://api.avots.ai/openai   (no /v1)
API Path:      (leave blank)
API Key:       av_mcp_YOUR_KEY
Model:         anthropic/claude-sonnet-4.6
```

(Chatbox · OpenAI API compatible)

> CRITICAL: Chatbox auto-appends /v1/chat/completions to the API Host, so omit the trailing /v1. Pasting the full /v1 URL doubles the path.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/chatbox
