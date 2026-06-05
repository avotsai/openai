# avots-openai

OpenAI-compatible API for **[avots.ai](https://avots.ai)** — point any OpenAI client at avots and reach **Claude, GPT, Gemini, DeepSeek and Grok** on a single balance.

```
Base URL:  https://api.avots.ai/openai/v1
API key:   av_mcp_<48hex>   (mint at https://app.avots.ai/#/settings/openai)
Model:     anthropic/claude-sonnet-4.6   (or any id from the table below)
```

It implements `POST /v1/chat/completions` (streaming and non-streaming) and `GET /v1/models` in the exact OpenAI format, so existing OpenAI clients and SDKs work unchanged. Requests bill per call against your avots balance — the same balance used by the web app, Telegram bot and the [MCP server](https://github.com/avotsai/avots-mcp).

> **Same key, two surfaces.** Your `av_mcp_` key also authenticates the avots **MCP server** (`https://mcp.avots.ai/`) for image / video / audio / avatar **tools**. The OpenAI API is the *model* (chat, with full OpenAI [function calling](#function-calling-tools)); MCP adds avots's own *generation tools* (image / video / audio). They are separate connections on one key — see [avots-mcp](https://github.com/avotsai/avots-mcp).

## Quick start

```bash
curl https://api.avots.ai/openai/v1/chat/completions \
  -H "Authorization: Bearer av_mcp_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-4.6",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

Python:

```python
from openai import OpenAI
client = OpenAI(api_key="av_mcp_YOUR_KEY", base_url="https://api.avots.ai/openai/v1")
r = client.chat.completions.create(
    model="anthropic/claude-sonnet-4.6",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(r.choices[0].message.content)
```

Node / TypeScript:

```ts
import OpenAI from "openai";
const client = new OpenAI({ apiKey: "av_mcp_YOUR_KEY", baseURL: "https://api.avots.ai/openai/v1" });
const r = await client.chat.completions.create({
  model: "anthropic/claude-sonnet-4.6",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(r.choices[0].message.content);
```

## Pick your client

| Client | Guide | How |
| --- | --- | --- |
| **Open WebUI** | [docs/open-webui.md](docs/open-webui.md) | Admin → Connections → OpenAI API |
| **LibreChat** | [docs/librechat.md](docs/librechat.md) | `librechat.yaml` → `endpoints.custom` |
| **Cursor** | [docs/cursor.md](docs/cursor.md) | Settings → Models → override OpenAI base URL |
| **Cline** | [docs/cline.md](docs/cline.md) | API Provider → OpenAI Compatible |
| **Continue.dev** | [docs/continue.md](docs/continue.md) | `config.yaml` → `models` (provider: openai) |
| **Aider** | [docs/aider.md](docs/aider.md) | `OPENAI_API_BASE` env + `--model openai/<id>` |
| **openclaw** | [docs/openclaw.md](docs/openclaw.md) | `openclaw.json` → `models.providers` |
| **Hermes** | [docs/hermes.md](docs/hermes.md) | base URL + key |
| **SillyTavern** | [docs/sillytavern.md](docs/sillytavern.md) | Chat Completion → Custom (OpenAI-compatible) |
| **AnythingLLM** | [docs/anythingllm.md](docs/anythingllm.md) | LLM → Generic OpenAI |
| **Chatbox** | [docs/chatbox.md](docs/chatbox.md) | Custom provider — host **without** `/v1` |
| **Python SDK** | [docs/python.md](docs/python.md) | `OpenAI(base_url=…, api_key=…)` |
| **Node.js SDK** | [docs/node.md](docs/node.md) | `new OpenAI({ baseURL, apiKey })` |

Ready-to-paste config snippets live under [`examples/`](examples/). Web versions of every guide (10 languages): [avots.ai/openai](https://avots.ai/openai).

## Function calling (tools)

Standard OpenAI **function / tool calling** works out of the box. The endpoint forwards `tools`, `tool_choice` and `parallel_tool_calls` (plus the legacy `functions` / `function_call`) to the model and streams `tool_calls` back, so agent frameworks like **LangChain, LlamaIndex, Langflow and n8n** get real tool calls. Whether a request actually calls a tool depends on the model you pick — Claude, GPT and Gemini all support it.

> Not to be confused with the avots **MCP** tools above: those are avots's own image / video / audio generation tools, exposed as a *separate* MCP connection. **This** is *your own* functions, defined per request in the OpenAI format.

```bash
curl https://api.avots.ai/openai/v1/chat/completions \
  -H "Authorization: Bearer av_mcp_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-opus-4.8",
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

| Model id | Best for | ~⚡ / Q&A* |
| --- | --- | --- |
| `openai/gpt-5.5-pro` | Max intelligence, hardest tasks | ~189 |
| `anthropic/claude-opus-4.8` | Top Claude, long reasoning | ~27 |
| `anthropic/claude-sonnet-4.6` | Balanced (default) | ~16 |
| `google/gemini-3.1-pro-preview` | Fresh Gemini Pro | ~13 |
| `google/gemini-2.5-pro` | Stable Gemini Pro | ~10 |
| `anthropic/claude-haiku-4.5` | Fast Claude | ~5 |
| `deepseek/deepseek-r1` | Cheap reasoning | ~3 |
| `google/gemini-2.5-flash` | Fast and cheap | ~3 |
| `openai/gpt-5-mini` | Cheap OpenAI | ~2 |
| `x-ai/grok-4-fast` | Cheapest and fastest | ~1 |

\* Estimate for a ~500-word question and ~500-word answer; longer chats cost more.

## Notes

- **Model id is free text** in most clients — `anthropic/claude-sonnet-4.6` passes through unchanged. Only clients that read `GET /v1/models` show a dropdown.
- **Keep `/v1`** on the base URL for every client **except Chatbox** (it appends `/v1/chat/completions` itself — give it `https://api.avots.ai/openai/v1` minus the `/v1`). See [docs/chatbox.md](docs/chatbox.md).
- **Billing** is per request from your avots balance; an empty or unknown model falls back to Sonnet.

## License

MIT — see [LICENSE](LICENSE).
