# Chatbox

Chatbox can add a custom OpenAI-compatible provider. One detail: the host has no /v1.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-5.6`.

## Setup

1. Open Settings → Model Provider → Add and select OpenAI API compatible.
2. Set API Host to https://api.avots.ai/openai (NO /v1), leave API Path blank and paste av_mcp_YOUR_KEY as the API Key.
3. Add anthropic/claude-sonnet-5.6 by hand, then click Check.

```
Provider type: OpenAI API compatible
Name:          avots
API Host:      https://api.avots.ai/openai   (no /v1)
API Path:      (leave blank)
API Key:       av_mcp_YOUR_KEY
Model:         anthropic/claude-sonnet-5.6
```

(Chatbox · OpenAI API compatible)

> Chatbox adds /v1/chat/completions to a host without /v1. Older versions double the path if you paste the full /v1 URL, so leave /v1 out.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-5.6.

## More

Web guide (14 languages): https://avots.ai/openai/chatbox
