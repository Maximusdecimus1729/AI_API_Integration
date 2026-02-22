export default function LearnTab() {
  const concepts = [
    {
      step: "01",
      title: "The API Call",
      description: "This is the heart of everything. You POST a list of messages, you get back an AI response. That's it.",
      code: `const response = await fetch(
  "https://api.anthropic.com/v1/messages",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages: [
        { role: "user", content: "Explain React hooks" }
      ]
    })
  }
);
const data = await response.json();
const aiReply = data.content[0].text; // ← AI's answer is here`,
    },
    {
      step: "02",
      title: "Message History (Multi-turn Chat)",
      description: "AI has no memory. To have a conversation, you send the FULL history every time.",
      code: `const [messages, setMessages] = useState([]);

const newMessages = [
  ...messages,
  { role: "user", content: userInput }
];

const reply = await callAPI(newMessages);

setMessages([
  ...newMessages,
  { role: "assistant", content: reply }
]);`,
    },
    {
      step: "03",
      title: "System Prompts",
      description: "Give your AI a persona, rules, or focus area. This shapes how the AI behaves.",
      code: `body: JSON.stringify({
  model: "claude-sonnet-4-6",
  max_tokens: 1000,
  system: "You are a senior React developer. 
           Only answer questions about React and TypeScript.
           Keep answers concise and include code examples.",
  messages: conversationHistory
})`,
    },
    {
      step: "04",
      title: "Loading & Error States",
      description: "API calls take 1-3 seconds. Always handle loading and errors.",
      code: `const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);

async function handleSend() {
  setIsLoading(true);
  setError(null);
  
  try {
    const reply = await callAPI(messages);
    setMessages(prev => [...prev, 
      { role: "assistant", content: reply }
    ]);
  } catch (err) {
    setError("Something went wrong. Try again.");
  } finally {
    setIsLoading(false);
  }
}`,
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: "40px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "normal", color: "#f0e8d8", margin: "0 0 8px" }}>
          How AI Integration Works
        </h2>
        <p style={{ color: "#888", fontSize: "15px", margin: 0, lineHeight: 1.6 }}>
          4 concepts. Master these and you can build any AI-powered feature.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        {concepts.map((c) => (
          <div key={c.step} style={{ border: "1px solid #222", borderRadius: "8px", overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", background: "#161616", display: "flex", gap: "20px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "11px", color: "#e8c87a", fontFamily: "monospace", letterSpacing: "0.1em", marginTop: "3px" }}>
                STEP {c.step}
              </span>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "17px", color: "#f0e8d8", fontWeight: "normal" }}>{c.title}</h3>
                <p style={{ margin: 0, color: "#888", fontSize: "14px", lineHeight: 1.6 }}>{c.description}</p>
              </div>
            </div>
            <div style={{ background: "#0a0a0a", padding: "20px 24px", borderTop: "1px solid #1a1a1a" }}>
              <pre style={{
                margin: 0, fontSize: "12.5px", lineHeight: "1.8", color: "#a8d4b8",
                fontFamily: "'Courier New', monospace", whiteSpace: "pre-wrap",
              }}>
                {c.code}
              </pre>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "32px", padding: "20px 24px", background: "#161208", border: "1px solid #3a2e0a", borderRadius: "8px" }}>
        <p style={{ margin: 0, color: "#c8a84a", fontSize: "13px", lineHeight: 1.7 }}>
          <strong style={{ color: "#e8c87a" }}>💡 Pro tip:</strong> Head to the <strong>Chat</strong> tab to see a fully working implementation. The <strong>Personas</strong> tab shows how system prompts change the AI's behavior.
        </p>
      </div>
    </div>
  );
}