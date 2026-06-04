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
