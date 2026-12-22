# Aider

Aider talks to any OpenAI-compatible endpoint via two env vars and the litellm openai/ model prefix.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-5.6`.

## Setup

1. Export OPENAI_API_BASE and OPENAI_API_KEY.
2. Run aider with --model openai/anthropic/claude-sonnet-5.6. The openai/ prefix routes through /chat/completions.
3. To use another model, change the id after openai/.

```
export OPENAI_API_BASE=https://api.avots.ai/openai/v1
export OPENAI_API_KEY=av_mcp_YOUR_KEY
aider --model openai/anthropic/claude-sonnet-5.6
```

(shell, see [`examples/aider.sh`](../examples/aider.sh))

> The openai/ prefix is mandatory (it tells litellm to use the OpenAI-compatible path). A "model not known" warning is cosmetic.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-5.6.

## More

Web guide (14 languages): https://avots.ai/openai/aider
