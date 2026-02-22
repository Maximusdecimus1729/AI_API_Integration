import { useState } from "react";
import LearnTab from "./components/LearnTab";
import ChatTab from "./components/ChatTab";
import PersonasTab from "./components/PersonasTab";

const tabs = ["learn", "chat", "personas"] as const;
type Tab = typeof tabs[number];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("learn");

  return (
    <div style={{ fontFamily: "'Georgia', serif", minHeight: "100vh", background: "#0f0f0f", color: "#e8e0d0" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #2a2a2a", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "20px", fontWeight: "normal", letterSpacing: "0.05em", color: "#f0e8d8" }}>
            AI × React
          </h1>
          <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#666", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Integration Handbook
          </p>
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "8px 18px", border: "1px solid", borderRadius: "4px", cursor: "pointer",
              fontSize: "13px", textTransform: "capitalize", letterSpacing: "0.05em",
              background: activeTab === tab ? "#e8c87a" : "transparent",
              color: activeTab === tab ? "#0f0f0f" : "#888",
              borderColor: activeTab === tab ? "#e8c87a" : "#2a2a2a",
              transition: "all 0.2s",
            }}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "40px 32px" }}>
        {activeTab === "learn" && <LearnTab />}
        {activeTab === "chat" && <ChatTab />}
        {activeTab === "personas" && <PersonasTab />}
      </div>
    </div>
  );
}
