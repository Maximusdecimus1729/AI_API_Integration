import { useState, useRef, useEffect } from "react";
import { createMessage, callClaudeAPI } from "../utils/api";

export default function ChatTab() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string; id: number }[]
  >([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function handleSend() {
    if (!input.trim() || isLoading) return;

    const userMessage = createMessage("user", input.trim());
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const reply = await callClaudeAPI(
        newMessages,
        "You are a helpful assistant teaching web development and AI integration."
      );
      setMessages((prev) => [...prev, createMessage("assistant", reply)]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "API call failed. Check your API key in utils/api.ts");
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "normal", color: "#f0e8d8", margin: "0 0 8px" }}>
          Live Chat Demo
        </h2>
        <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>
          A fully working chat component. Study the source to see all 4 concepts in action.
        </p>
      </div>

      <div style={{ border: "1px solid #222", borderRadius: "8px", overflow: "hidden", display: "flex", flexDirection: "column", height: "520px" }}>
        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {messages.length === 0 && (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1a1a1a", border: "1px solid #2a2a2a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                ✦
              </div>
              <p style={{ color: "#555", fontSize: "14px", textAlign: "center", margin: 0 }}>
                Ask anything about AI integration, React, or APIs
              </p>
            </div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "75%", padding: "12px 16px", borderRadius: "8px",
                fontSize: "14px", lineHeight: "1.7",
                background: msg.role === "user" ? "#e8c87a" : "#1a1a1a",
                color: msg.role === "user" ? "#0f0f0f" : "#d8d0c0",
                border: msg.role === "user" ? "none" : "1px solid #252525",
              }}>
                {msg.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div style={{ padding: "12px 16px", background: "#1a1a1a", border: "1px solid #252525", borderRadius: "8px", display: "flex", gap: "6px", alignItems: "center" }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{
                    width: "6px", height: "6px", borderRadius: "50%", background: "#555",
                    animation: "pulse 1.2s ease-in-out infinite",
                    animationDelay: `${i * 0.2}s`,
                  }} />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div style={{ padding: "12px 16px", background: "#1a0a0a", border: "1px solid #3a1515", borderRadius: "8px", color: "#c87a7a", fontSize: "13px" }}>
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ borderTop: "1px solid #1a1a1a", padding: "16px", display: "flex", gap: "10px", background: "#0a0a0a" }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message... (Enter to send, Shift+Enter for new line)"
            rows={1}
            style={{
              flex: 1, background: "#161616", border: "1px solid #2a2a2a", borderRadius: "6px",
              color: "#e8e0d0", padding: "10px 14px", fontSize: "14px", resize: "none",
              fontFamily: "inherit", outline: "none", lineHeight: 1.5,
            }}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            style={{
              padding: "10px 20px", borderRadius: "6px", border: "none", cursor: "pointer",
              background: isLoading || !input.trim() ? "#2a2a2a" : "#e8c87a",
              color: isLoading || !input.trim() ? "#555" : "#0f0f0f",
              fontSize: "13px", fontWeight: "bold", transition: "all 0.2s",
            }}
          >
            {isLoading ? "..." : "Send →"}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}