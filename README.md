d
# Marquee catalog chat

The browser sends chat history and the current show catalog to `/api/chat`. The Vercel serverless function builds the catalog-only prompt and calls Anthropic. The Anthropic key is read only on the server from `ANTHROPIC_API_KEY`; it is never referenced by Vite or bundled into browser JavaScript.

The function uses Anthropic's Messages API at `https://api.anthropic.com/v1/messages` and the current Claude Sonnet model ID `claude-sonnet-5-5`. For organization-scoped API keys, set `ANTHROPIC_WORKSPACE_ID` too. Workspace-scoped keys do not need that setting.

## Test locally

1. Install project dependencies with `npm install`.
2. Install the Vercel CLI once with `npm install --global vercel`.
3. Copy `.env.example` to `.env.local`.
4. Replace `your_api_key_here` with your full Anthropic API key in `.env.local`. For an organization-scoped key, set `ANTHROPIC_WORKSPACE_ID` to the workspace ID from Anthropic Console. Do not include quotes or share the key.
5. Run `vercel dev` (or `npm run dev`, which runs the same command). The first run may ask you to sign in and link the local project to Vercel.
6. Open the local URL printed by Vercel and ask the chat a question.

Restart `vercel dev` after changing local environment variables. `.env.local` is ignored by Git. The Vercel CLI is installed separately rather than added to the app dependencies.

## Deploy to Vercel

1. Import this repository into Vercel and deploy the project from its root directory. Vercel will build the Vite frontend and deploy `api/chat.js` as a serverless function.
2. In Vercel, open **Project Settings → Environment Variables**.
3. Add `ANTHROPIC_API_KEY` with your full Anthropic key. If the key is organization-scoped, also add `ANTHROPIC_WORKSPACE_ID` with the workspace ID.
4. Select the environments to use (at least **Production**, and **Preview** if needed), save, and redeploy.

GitHub Pages is static hosting and cannot run this function. Use the Vercel deployment URL for the working AI chat; never put the key in frontend code, a `VITE_` variable, or a committed environment file.