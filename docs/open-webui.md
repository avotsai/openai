# Open WebUI

Open WebUI adds avots as an OpenAI API connection; every avots model then appears in the model picker.

Base URL `https://api.avots.ai/openai/v1` · key `av_mcp_YOUR_KEY` (mint at https://app.avots.ai/#/settings/openai) · model `anthropic/claude-sonnet-5.6`.

## Setup

1. Go to Admin Panel → Settings → Connections, click + and choose the OpenAI-compatible connection with Chat Completions. Before version 0.14 the + button is under Manage OpenAI API Connections and there is no choice.
2. Set URL to https://api.avots.ai/openai/v1 and API Key to av_mcp_YOUR_KEY.
3. In Model IDs type anthropic/claude-sonnet-5.6 and press Enter (in older versions click +). Add more ids the same way, or leave the field empty to list every model.
4. Save, open a new chat and pick the model.

> Open WebUI is configured through its UI, so there is no config file to paste.

## Verify

Send a short prompt; you should get a reply from anthropic/claude-sonnet-5.6.

## More

Web guide (14 languages): https://avots.ai/openai/open-webui
