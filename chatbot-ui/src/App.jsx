import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "bot",
      text: "Hi! I'm Arold's AI assistant. I can tell you about his skills, projects, and experience. Feel free to ask anything!",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  const sendMessage = async (customMessage) => {
    const finalMessage = (customMessage || message).trim();

    if (!finalMessage || loading) return;

    const updatedChat = [...chat, { role: "user", text: finalMessage }];

    setChat(updatedChat);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: finalMessage }),
      });

      const data = await response.json();

      setChat([
        ...updatedChat,
        {
          role: "bot",
          text: data.reply || "Sorry, I could not generate a reply.",
        },
      ]);
    } catch (error) {
      setChat([
        ...updatedChat,
        {
          role: "bot",
          text: "Something went wrong while contacting the server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="app">
      <div className="chat-container">
        <header className="chat-header">
          <h1>Arold AI Assistant</h1>
          <p>Ask about skills, projects, education, and experience.</p>
        </header>

        <div className="chat-messages">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.role === "user" ? "user" : "bot"}`}
            >
              <p>{msg.text.replace(/\*\*/g, "")}</p>
            </div>
          ))}

          {loading && (
            <div className="message bot">
              <p>Typing...</p>
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>

        <div className="suggested-questions">
          <button onClick={() => sendMessage("What are Arold's main skills?")}>
            Skills
          </button>
          <button onClick={() => sendMessage("Tell me about his projects")}>
            Projects
          </button>
          <button onClick={() => sendMessage("What is his background?")}>
            Background
          </button>
          <button onClick={() => sendMessage("Why should a company hire Arold?")}>
            Why hire him?
          </button>
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Ask something about Arold..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={() => sendMessage()} disabled={loading}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;