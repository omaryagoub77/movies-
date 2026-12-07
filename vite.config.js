import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const pagesBasePath = process.env.PAGES_BASE_PATH;
const [repositoryOwner, repositoryName] = (process.env.GITHUB_REPOSITORY || "").split("/");
const defaultBase =
  repositoryOwner &&
  repositoryName &&
  repositoryName.toLowerCase() !== `${repositoryOwner.toLowerCase()}.github.io`
    ? `/${repositoryName}/`
    : "/";
const normalizedPagesBasePath = (pagesBasePath || "").replace(/^\/+|\/+$/g, "");
const base =
  pagesBasePath === undefined
    ? defaultBase
    : normalizedPagesBasePath
      ? `/${normalizedPagesBasePath}/`
      : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5175,
    proxy: {
      "/api": "http://127.0.0.1:3001",
    },
  },
});
