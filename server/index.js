import "dotenv/config";
import { createServer } from "node:http";
import { handleChat } from "./api.js";

const port = Number(process.env.API_PORT || 3001);
const host = process.env.HOST || "127.0.0.1";

createServer(async (request, response) => {
  if (request.method === "POST" && request.url === "/api/chat") {
    return handleChat(request, response);
  }

  response.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify({ error: "Not found." }));
}).listen(port, host, () => {
  console.log(`Chat API listening on http://${host}:${port}`);
});
