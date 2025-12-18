import React, { useState } from "react";
import "../Dashboard.css";

const AIAssistant = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I can help with payments, transactions, or UI tips." },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    // Simulate AI reply (placeholder). Replace with real API call.
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "bot", text: "Thanks — I recommend checking the Payments section to send funds. (AI placeholder)" }]);
    }, 800);
  };

  return (
    <div className={`ai-assistant ${open ? "open" : ""}`}>
      <button className="ai-toggle" onClick={() => setOpen(prev => !prev)} aria-label="Open AI assistant">
        🤖
      </button>

      {open && (
        <div className="ai-panel">
          <div className="ai-header">Assistant</div>
          <div className="ai-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="ai-controls">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask me about payments or UI..." />
            <button onClick={send}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
