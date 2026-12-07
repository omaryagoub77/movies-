export async function askClaudeChat(messagesHistory, catalogData) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messagesHistory: messagesHistory.slice(-12).map((message) => ({
        role: message.role,
        content: message.content ?? message.text,
      })),
      catalogData,
    }),
  });

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      "The chat API returned a non-JSON response. Run the site with `vercel dev` or check the deployed Vercel function."
    );
  }

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || "The chat service could not answer. Please try again.");
  }
  if (typeof result.reply !== "string") {
    throw new Error("The chat service returned an invalid reply. Please try again.");
  }

  return result.reply;
}

export function askClaudeAboutShow(show, catalogData) {
  const title = String(show?.title || "this show");
  return askClaudeChat(
    [{ role: "user", content: `Tell me about ${title} using the website catalog.` }],
    catalogData
  );
}
