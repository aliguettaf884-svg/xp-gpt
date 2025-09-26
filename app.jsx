import React, { useState } from "react";
import Chat from "./Chat";
import "./App.css";

export default function App() {
  const [apiKey, setApiKey] = useState("");

  return (
    <div className="app">
      <h1>🚀 XP-GPT — تعليم الأمن السيبراني (دفاعي)</h1>
      <p>أنا XP-GPT. أساعدك على تعلم أوامر كالي والمفاهيم الأمنية بشكل قانوني ودفاعي.</p>

      <div className="apikey">
        <input
          type="password"
          placeholder="ضع OpenAI API Key (اختياري)"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />
      </div>

      <Chat apiKey={apiKey} />
    </div>
  );
}