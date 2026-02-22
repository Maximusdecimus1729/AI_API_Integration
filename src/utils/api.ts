
/// <reference types="vite/client" />

export const createMessage = (role: "user" | "assistant", content: string) => ({
  role,
  content,
  id: Date.now() + Math.random(),
});

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
;

export async function callClaudeAPI(
  messages: { role: "user" | "assistant"; content: string }[],
  systemPrompt: string = ""
): Promise<string> {

  // Gemini uses "user" and "model" instead of "user" and "assistant"
  const geminiMessages = messages.map(({ role, content }) => ({
    role: role === "assistant" ? "model" : "user",
    parts: [{ text: content }],
  }));

  const body: any = {
    contents: geminiMessages,
  };

  // System prompt goes in a separate field in Gemini
  if (systemPrompt) {
    body.systemInstruction = {
      parts: [{ text: systemPrompt }],
    };
  }

  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(`Gemini API Error: ${err.error?.message}`);
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text; // ← Gemini's reply is here
}