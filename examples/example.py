from openai import OpenAI

client = OpenAI(
    api_key="av_mcp_YOUR_KEY",
    base_url="https://api.avots.ai/openai/v1",
)
r = client.chat.completions.create(
    model="anthropic/claude-sonnet-4.6",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(r.choices[0].message.content)
