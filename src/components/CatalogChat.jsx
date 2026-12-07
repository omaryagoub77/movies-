import { useEffect, useRef, useState } from "react";

const SUGGESTIONS = [
  "How many shows are in the catalog?",
  "Which show has the highest rating?",
];

export function CatalogChat({ shows }) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  async function sendQuestion(value = question) {
    const text = value.trim();
    if (!text || isSending) return;

    const history = messages;
    setMessages((current) => [...current, { role: "user", text }]);
    setQuestion("");
    setIsSending(true);

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, history, shows }),
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          "The chat API is not available on this website yet. GitHub Pages only serves static files; deploy the chat server and route this API request to it."
        );
      }

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("The chat server returned an invalid response. Please try again later.");
      }

      if (!response.ok) {
        throw new Error(result.error || "The chat service could not answer. Please try again.");
      }

      if (typeof result.answer !== "string") {
        throw new Error("The chat server response did not contain an answer. Please try again later.");
      }

      setMessages((current) => [...current, { role: "assistant", text: result.answer }]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: error instanceof Error ? error.message : "The chat service could not answer. Please try again.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <aside className="catalog-chat">
      {isOpen ? (
        <section className="chat-panel" aria-label="Catalog chat">
          <header className="chat-header">
            <div>
              <p className="chat-title">Catalog help</p>
              <p className="chat-subtitle">Answers from this show's catalog</p>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close catalog chat"
            >
              ×
            </button>
          </header>

          <div className="chat-messages" aria-live="polite">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <p>Hi! I can help you explore the shows on this page.</p>
                <p className="chat-note">I only use information in the current catalog.</p>
                <div className="chat-suggestions">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      type="button"
                      key={suggestion}
                      onClick={() => sendQuestion(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((message, index) => (
                  <p className={`chat-message is-${message.role}`} key={`${index}-${message.role}`}>
                    {message.text}
                  </p>
                ))}
                {isSending && <p className="chat-message is-assistant">Thinking…</p>}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendQuestion();
            }}
          >
            <label className="chat-input-label" htmlFor="catalog-chat-input">
              Ask about the shows
            </label>
            <div className="chat-input-row">
              <input
                id="catalog-chat-input"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask a question..."
                autoComplete="off"
                maxLength={2000}
              />
              <button type="submit" disabled={!question.trim() || isSending}>
                {isSending ? "Sending…" : "Send"}
              </button>
            </div>
          </form>
        </section>
      ) : (
        <button
          type="button"
          className="chat-launcher"
          onClick={() => setIsOpen(true)}
          aria-expanded={false}
          aria-label="Open catalog chat"
        >
          <span aria-hidden="true">?</span>
          Ask about shows
        </button>
      )}
    </aside>
  );
}
