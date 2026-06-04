# AnythingLLM

AnythingLLM has a Generic OpenAI provider for any OpenAI-compatible endpoint.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Open LLM settings** — Settings → AI Providers → LLM → choose Generic OpenAI.
2. **Fill the fields** — Base URL https://api.avots.ai/openai/v1, API Key av_mcp_YOUR_KEY, Chat Model Name anthropic/claude-sonnet-4.6.
3. **Set context and tokens** — Enter the Token context window and a Max Tokens value, then save.

```
LLM Provider:         Generic OpenAI
Base URL:             https://api.avots.ai/openai/v1
API Key:              av_mcp_YOUR_KEY
Chat Model Name:      anthropic/claude-sonnet-4.6
Token context window: 200000
Max Tokens:           4096
```

(AnythingLLM · Generic OpenAI)

> No model auto-discovery — type the Chat Model Name by hand. Set context/max-tokens correctly or context silently truncates. This configures the chat LLM only.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/anythingllm
