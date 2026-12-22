# Python SDK

The official openai Python package takes a base_url.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-5.6`.

## Setup

1. Run pip install openai.
2. Create the client with base_url https://api.avots.ai/openai/v1 and your av_mcp_YOUR_KEY.
3. Call client.chat.completions.create(model="anthropic/claude-sonnet-5.6", messages=[...]).

```
from openai import OpenAI

client = OpenAI(
    api_key="av_mcp_YOUR_KEY",
    base_url="https://api.avots.ai/openai/v1",
)
r = client.chat.completions.create(
    model="anthropic/claude-sonnet-5.6",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(r.choices[0].message.content)
```

(see [`examples/example.py`](../examples/example.py))

> base_url must include /v1; the SDK appends only the route.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-5.6.

## More

Web guide (14 languages): https://avots.ai/openai/python
