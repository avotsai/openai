# Node.js SDK

The official openai npm package takes a baseURL (stable v4–v6).

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Install** — npm install openai
2. **Set baseURL and key** — Create the client with baseURL https://api.avots.ai/openai/v1 and your av_mcp_YOUR_KEY.
3. **Call a model** — client.chat.completions.create({ model: "anthropic/claude-sonnet-4.6", messages: [...] }).

```
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "av_mcp_YOUR_KEY",
  baseURL: "https://api.avots.ai/openai/v1",
});
const r = await client.chat.completions.create({
  model: "anthropic/claude-sonnet-4.6",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(r.choices[0].message.content);
```

(see [`examples/example.ts`](../examples/example.ts))

> Keep the key server-side; the browser needs dangerouslyAllowBrowser, which exposes it.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/node
