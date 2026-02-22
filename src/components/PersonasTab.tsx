import { useState } from "react";
import { createMessage, callGeminiAPI } from "../utils/api";

const personas = [
  {
    name: "Code Reviewer",
    emoji: "🔍",
    color: "#7ab8e8",
    prompt: "You are a senior engineer doing a code review. Be direct, critical, and constructive. Point out bugs, bad practices, and suggest improvements.",
    starter: "Review this code: const data = await fetch(url).then(r => r.json())",
  },
  {
    name: "ELI5 Teacher",
    emoji: "🧒",
    color: "#a8e87a",
    prompt: "Explain everything like the user is 5 years old. Use simple words, fun analogies, and real-world comparisons. Avoid jargon completely.",
    starter: "What is an API?",
  },
  {
    name: "Hype Coach",
    emoji: "🔥",
    color: "#e8a87a",
    prompt: "You are an extremely enthusiastic motivational coach. Everything the user does is AMAZING. Use lots of energy and genuinely hype them up while being helpful.",
    starter: "I just made my first fetch() call!",
  },
];

type Message = { role: "user" | "assistant"; content: string; id: number };

export default function PersonasTab() {
  const [activePersona, setActivePersona] = useState(personas[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(personas[0].starter);
  const [isLoading, setIsLoading] = useState(false);

  function switchPersona(persona: typeof personas[0]) {
    setActivePersona(persona);
    setMessages([]);
    setInput(persona.starter);
  }

  async function handleSend() {
    if (!input.trim() || isLoading) return;
    const userMsg = createMessage("user", input.trim());
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setIsLoading(true);
    try {
      const reply = await callGeminiAPI(newMsgs, activePersona.prompt);
      setMessages((prev) => [...prev, createMessage("assistant", reply)]);
    } catch {
      setMessages((prev) => [...prev, createMessage("assistant", "[Error calling API]")]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "normal", color: "#f0e8d8", margin: "0 0 8px" }}>
          The Power of System Prompts
        </h2>
        <p style={{ color: "#888", fontSize: "14px", margin: 0, lineHeight: 1.6 }}>
          Same AI, completely different personality. This is how focused AI tools are built.
        </p>
      </div>

      {/* Persona Selector */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        {personas.map((p) => (
          <button key={p.name} onClick={() => switchPersona(p)} style={{
            flex: 1, padding: "16px", border: "1px solid",
            borderColor: activePersona.name === p.name ? p.color : "#222",
            borderRadius: "8px", cursor: "pointer", background: "transparent", textAlign: "left",
          }}>
            <div style={{ fontSize: "22px", marginBottom: "6px" }}>{p.emoji}</div>
            <div style={{ fontSize: "13px", color: activePersona.name === p.name ? p.color : "#888", fontWeight: "bold" }}>
              {p.name}
            </div>
          </button>
        ))}
      </div>

      {/* System Prompt Display */}
      <div style={{ marginBottom: "20px", padding: "14px 16px", background: "#0a0a0a", border: "1px solid #1a1a1a", borderLeft: `3px solid ${activePersona.color}`, borderRadius: "0 6px 6px 0" }}>
        <div style={{ fontSize: "10px", color: "#555", letterSpacing: "0.15em", marginBottom: "6px" }}>SYSTEM PROMPT</div>
        <p style={{ margin: 0, fontSize: "13px", color: "#888", lineHeight: 1.6, fontStyle: "italic" }}>
          "{activePersona.prompt}"
        </p>
      </div>

      {/* Chat */}
      <div style={{ border: "1px solid #222", borderRadius: "8px", overflow: "hidden" }}>
        <div style={{ minHeight: "180px", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", background: "#0d0d0d" }}>
          {messages.length === 0 && (
            <p style={{ color: "#444", fontSize: "13px", margin: "auto", textAlign: "center" }}>
              Send a message to see this persona in action
            </p>
          )}
          {messages.map((msg) => (
            <div key={msg.id} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "80%", padding: "10px 14px", borderRadius: "6px", fontSize: "13px", lineHeight: 1.7,
                background: msg.role === "user" ? "#1e1e1e" : "transparent",
                color: msg.role === "user" ? "#d0c8b8" : "#c0b8a8",
                border: msg.role === "user" ? "1px solid #2a2a2a" : "none",
                borderLeft: msg.role === "assistant" ? `2px solid ${activePersona.color}` : undefined,
                paddingLeft: msg.role === "assistant" ? "14px" : undefined,
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && <p style={{ color: "#555", fontSize: "13px", margin: 0, paddingLeft: "14px" }}>Thinking...</p>}
        </div>
        <div style={{ borderTop: "1px solid #1a1a1a", padding: "12px", display: "flex", gap: "8px", background: "#0a0a0a" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            style={{
              flex: 1, background: "#161616", border: "1px solid #2a2a2a", borderRadius: "5px",
              color: "#e8e0d0", padding: "9px 12px", fontSize: "13px", fontFamily: "inherit", outline: "none",
            }}
          />
          <button onClick={handleSend} disabled={isLoading} style={{
            padding: "9px 16px", borderRadius: "5px", border: "none", cursor: "pointer",
            background: activePersona.color, color: "#0f0f0f", fontSize: "12px", fontWeight: "bold",
          }}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}