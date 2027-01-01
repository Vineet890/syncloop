import { useRef, useEffect } from "react";

function InlineText({ text }) {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
    .map((part, i) =>
      part.startsWith("**") ? (
        <strong key={i}>{part.slice(2, -2)}</strong>
      ) : part.startsWith("`") ? (
        <code key={i}>{part.slice(1, -1)}</code>
      ) : (
        part
      ),
    );
}
export function MessageText({ text = "" }) {
  const blocks = [];
  const lines = String(text ?? "").split("\n");
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const isOrdered = /^\s*\d+\.\s+/.test(line);
    const listPattern = isOrdered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/;
    if (listPattern.test(line)) {
      const items = [];
      const start = index;
      while (index < lines.length && listPattern.test(lines[index])) {
        items.push(
          <li key={index}>
            <InlineText text={lines[index].replace(listPattern, "")} />
          </li>,
        );
        index++;
      }
      index--;
      blocks.push(
        isOrdered ? <ol key={start}>{items}</ol> : <ul key={start}>{items}</ul>,
      );
    } else if (/^#{1,6} /.test(line)) {
      blocks.push(
        <h4 key={index}>
          <InlineText text={line.replace(/^#+ /, "")} />
        </h4>,
      );
    } else {
      blocks.push(
        <p key={index}>
          <InlineText text={line} />
        </p>,
      );
    }
  }
  return <div className="message-text">{blocks}</div>;
}
export default function SyncIntelligenceChat({
  chatMessages,
  chatInput,
  setChatInput,
  handleSendMessage,
  isChatting,
}) {
  const scroll = useRef(null);
  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [chatMessages, isChatting]);
  return (
    <section className="panel chat-panel">
      <h2>Sync Intelligence</h2>
      <p className="section-copy">
        Ask questions about the recordings in this thread.
      </p>
      <div className="chat-scroll" ref={scroll} aria-live="polite">
        {!chatMessages.length ? (
          <div className="chat-prompts">
            <p>Start with a question</p>
            {[
              "What are the key decisions?",
              "What action items were discussed?",
              "Summarize this thread.",
            ].map((q) => (
              <button
                key={q}
                className="button secondary-button"
                onClick={() => setChatInput(q)}
              >
                {q} <span>↗</span>
              </button>
            ))}
          </div>
        ) : (
          chatMessages.map((message, i) => (
            <div
              className={
                "chat-message " +
                (message.role === "user" ? "user-message" : "assistant-message")
              }
              key={i}
            >
              <small>
                {message.role === "user" ? "You" : "Sync Intelligence"}
              </small>
              <MessageText text={message.text} />
            </div>
          ))
        )}
        {isChatting && (
          <div role="status" className="busy-state">
            Thinking…
          </div>
        )}
      </div>
      <form className="search-form" onSubmit={handleSendMessage}>
        <input
          className="field"
          aria-label="Ask Sync Intelligence"
          placeholder="Ask a question…"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          disabled={isChatting}
        />
        <button
          className="button primary-button"
          disabled={isChatting || !chatInput.trim()}
          aria-label="Send question"
        >
          ↑
        </button>
      </form>
    </section>
  );
}
