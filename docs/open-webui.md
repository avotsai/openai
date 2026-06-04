# Open WebUI

Open WebUI adds avots as an OpenAI API connection; every avots model then appears in the model picker.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-4.6`.

## Setup

1. **Open the connection settings** — Go to Settings (or Admin Panel) → Connections → OpenAI API and click +.
2. **Fill the fields** — API Base URL: https://api.avots.ai/openai/v1
API Key: av_mcp_YOUR_KEY
3. **Pick a model** — Open a new chat and select anthropic/claude-sonnet-4.6 (or any id). Use the "Model IDs" filter to limit the list.

> Open WebUI is configured through its UI, so there is no config file to paste.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-4.6.

## More

Web guide (10 languages): https://avots.ai/openai/open-webui
