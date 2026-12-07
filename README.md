d
# Catalog chat

The chat sends the question and current show catalog to a small server, which calls Anthropic and returns the answer. The server instructs the model to use only the catalog and to say when the answer is not there.

## Run locally

1. Paste your full Anthropic API key after `ANTHROPIC_API_KEY=` in the root `.env` file (spaces around the value are okay; do not include ellipses or quotes).
2. For an organization-scoped key, copy the workspace **ID** from the Workspaces page in Anthropic Console and set `ANTHROPIC_WORKSPACE_ID=wrkspc_...` on a new line in `.env`. This is the workspace ID, not the organization ID. A workspace-scoped key does not need this setting.
3. Run `npm run dev`.
4. Open the local Vite address shown in the terminal (usually `http://localhost:5175`).

The key is read only by the server and is excluded from Git. Do not add it to frontend code or a `VITE_` variable. Restart the dev server after changing `.env`.

## Deployment

GitHub Pages only hosts the static website; it cannot run or proxy this API server. On Pages, the chat API request therefore returns a 404 HTML page until a backend is deployed. To use AI chat on the published site, move the site behind a host that supports reverse proxying, deploy the `server` API to a Node-capable host, set `ANTHROPIC_API_KEY` (and `ANTHROPIC_WORKSPACE_ID`, if needed) in that host's secret environment settings, and route the site's `api/chat` path to the API. Set `HOST=0.0.0.0` if required by the API host. Do not publish the `.env` file or put the key in GitHub Pages build settings.