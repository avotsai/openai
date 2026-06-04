# Cursor

Cursor can point its OpenAI integration at a custom base URL.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Open Settings → Models** — Find the OpenAI API Key section.
2. **Override the base URL** — Paste your av_mcp_YOUR_KEY key, enable "Override OpenAI Base URL", enter https://api.avots.ai/openai/v1.
3. **Add a model** — Click Add model, enter anthropic/claude-sonnet-4.6, verify and save.

```
OpenAI API Key:           av_mcp_YOUR_KEY
Override OpenAI Base URL: https://api.avots.ai/openai/v1
Add model:               anthropic/claude-sonnet-4.6
```

(Cursor · Settings → Models)

> Caveat: a custom base URL disables Cursor built-in models and is used mainly in chat (Cmd/Ctrl+L); Agent/Tab may still use Cursor servers.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/cursor
