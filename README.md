# avots-openai

OpenAI-compatible API for [avots.ai](https://avots.ai). Point any OpenAI client at avots and reach Claude, GPT, Gemini, DeepSeek and Grok on a single balance.

```
Base URL:  https://api.avots.ai/openai/v1
API key:   av_mcp_<48hex>   (mint at https://app.avots.ai/#/settings/openai)
Model:     anthropic/claude-sonnet-5.6   (or any id from the table below)
```

It implements `POST /v1/chat/completions` (streaming and non-streaming) and `GET /v1/models` in the exact OpenAI format, so existing OpenAI clients and SDKs work unchanged. Requests bill per call against your avots balance, the same one used by the web app, Telegram bot and the [MCP server](https://github.com/avotsai/avots-mcp).

> The same `av_mcp_` key also works for the avots MCP server (`https://mcp.avots.ai/`), which has tools for images, video, audio and avatars. The OpenAI API described here is chat, including OpenAI [function calling](#function-calling-tools). They are two separate connections on one key. See [avots-mcp](https://github.com/avotsai/avots-mcp).

## Quick start

```bash
curl https://api.avots.ai/openai/v1/chat/completions \
  -H "Authorization: Bearer av_mcp_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-5.6",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

Python:

```python
from openai import OpenAI
client = OpenAI(api_key="av_mcp_YOUR_KEY", base_url="https://api.avots.ai/openai/v1")
r = client.chat.completions.create(
    model="anthropic/claude-sonnet-5.6",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(r.choices[0].message.content)
```

Node / TypeScript:

```ts
import OpenAI from "openai";
const client = new OpenAI({ apiKey: "av_mcp_YOUR_KEY", baseURL: "https://api.avots.ai/openai/v1" });
const r = await client.chat.completions.create({
  model: "anthropic/claude-sonnet-5.6",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(r.choices[0].message.content);
```

## Pick your client

| Client | Guide | How |
| --- | --- | --- |
| Open WebUI | [docs/open-webui.md](docs/open-webui.md) | Admin → Connections → OpenAI API |
| LibreChat | [docs/librechat.md](docs/librechat.md) | `librechat.yaml` → `endpoints.custom` |
| Cursor | [docs/cursor.md](docs/cursor.md) | Settings → Models → override OpenAI base URL |
| Cline | [docs/cline.md](docs/cline.md) | API Provider → OpenAI Compatible |
| Continue.dev | [docs/continue.md](docs/continue.md) | `config.yaml` → `models` (provider: openai) |
| Aider | [docs/aider.md](docs/aider.md) | `OPENAI_API_BASE` env + `--model openai/<id>` |
| openclaw | [docs/openclaw.md](docs/openclaw.md) | `openclaw.json` → `models.providers` |
| Hermes | [docs/hermes.md](docs/hermes.md) | base URL + key |
| SillyTavern | [docs/sillytavern.md](docs/sillytavern.md) | Chat Completion → Custom (OpenAI-compatible) |
| AnythingLLM | [docs/anythingllm.md](docs/anythingllm.md) | LLM → Generic OpenAI |
| Chatbox | [docs/chatbox.md](docs/chatbox.md) | Custom provider, host without `/v1` |
| Python SDK | [docs/python.md](docs/python.md) | `OpenAI(base_url=..., api_key=...)` |
| Node.js SDK | [docs/node.md](docs/node.md) | `new OpenAI({ baseURL, apiKey })` |

Ready-to-paste config snippets live under [`examples/`](examples/). Web versions of every guide (14 languages): [avots.ai/openai](https://avots.ai/openai).

## Function calling (tools)

Standard OpenAI function (tool) calling works. The endpoint forwards `tools`, `tool_choice` and `parallel_tool_calls` (plus the legacy `functions` / `function_call`) to the model and streams `tool_calls` back, so agent frameworks like LangChain, LlamaIndex, Langflow and n8n get real tool calls. Whether a request calls a tool depends on the model you pick. Claude, GPT and Gemini all support it.

Claude Opus 5.6 and Claude Sonnet 5.6 accept only automatic tool choice. With `tool_choice` set to `"required"` or to a named function they return HTTP 400: "This model does not support forced tool use." With `stream: true` the HTTP status is already 200, so the same error arrives as an SSE `data:` event with `"code": 400`. Claude Opus 5.5, Sonnet 5.5, Fable 5.1 and Fable 5.2 refuse forced calls too.

Send `"auto"`, or pick another model when you need a forced call: Claude Haiku 5.5, GPT-6.1 Sol, Gemini 3.1 Pro and DeepSeek V4.1 Flash accept `"required"`.

> These are your own functions, defined per request in the OpenAI format. The avots tools for images, video and audio are on the MCP server and need a separate connection.

```bash
curl https://api.avots.ai/openai/v1/chat/completions \
  -H "Authorization: Bearer av_mcp_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-opus-5.6",
    "messages": [{"role": "user", "content": "What is the weather in Riga? Call the tool."}],
    "tools": [{
      "type": "function",
      "function": {
        "name": "get_weather",
        "description": "Get current weather for a city",
        "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}
      }
    }],
    "tool_choice": "auto"
  }'
# → choices[0].message.tool_calls[0].function = get_weather({"city": "Riga"})
```

## Models and prices

Set the `model` field to any id below, or a lazy name like `claude` / `gpt` / `gemini` that maps to a sensible default. Full live list: `GET /openai/v1/models`.

| Model id | Best for | ⚡ per 1M tokens, in / out | ~⚡ / Q&A* |
| --- | --- | --- | --- |
| `openai/gpt-6.3-astra` | Max intelligence, hardest tasks | 16,000 / 80,000 | ~62 |
| `anthropic/claude-opus-5.6` | Top Claude, long reasoning | 8,000 / 40,000 | ~31 |
| `openai/gpt-6.1-sol` | High-end OpenAI at a quarter of Astra | 4,000 / 20,000 | ~16 |
| `anthropic/claude-sonnet-5.6` | Balanced (default) | 4,000 / 20,000 | ~16 |
| `google/gemini-3.1-pro-preview` | Fresh Gemini Pro | 4,000 / 24,000 | ~18 |
| `anthropic/claude-haiku-5.5` | Fast Claude, 20x cheaper than Sonnet | 200 / 1,000 | ~1 |
| `deepseek/deepseek-v4.1-flash` | Cheap reasoning | 300 / 1,300 | ~1 |
| `google/gemini-3.1-flash-lite` | Fast and cheap | 500 / 3,000 | ~2 |
| `nvidia/nemotron-3.5-super-vl:free` | Free NVIDIA open model, needs purchased tokens on the account | 0 | 0 |

1000⚡ is about $1. Prices as of 22 December 2026; the live list is at [api.avots.ai/openai/v1/pricing](https://api.avots.ai/openai/v1/pricing).

\* Estimate for a ~500-word question and ~500-word answer; longer chats cost more.

## Notes

- The model id is free text in most clients: `anthropic/claude-sonnet-5.6` passes through unchanged. Only clients that read `GET /v1/models` show a dropdown.
- Keep `/v1` on the base URL for every client except Chatbox. It appends `/v1/chat/completions` itself, so give it `https://api.avots.ai/openai`. See [docs/chatbox.md](docs/chatbox.md).
- Billing is per request from your avots balance.
- The API works only with purchased tokens: a subscription or any token pack, the free model included. Without them a call returns `402 insufficient_quota`. Welcome and bonus tokens are spent in the web app and the Telegram bot.
- Send the full id with its vendor prefix. A short or unknown name is replaced by one model per family: `gpt` goes to GPT-6.1 Sol, `claude` to Claude Sonnet 5.6, `gemini` to Gemini 3.1 Pro (3.1 Flash Lite when the name has `flash`), `grok` to Grok 4.3, `deepseek` to DeepSeek V4.1 Flash. So `claude-opus-5.6` without `anthropic/` runs Sonnet. An empty model also runs Sonnet.

## License

MIT, see [LICENSE](LICENSE).
