import { Plane, User } from "lucide-react";

export default function MessageBubble({ message }) {
  const isUser = message.sender === "user";

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className={`message-row ${isUser ? "user" : "bot"}`}>
      <div className={`message-avatar ${isUser ? "user" : "bot"}`}>
        {isUser ? <User size={14} /> : <Plane size={14} />}
      </div>
      <div className="message-content">
        <div className="message-bubble">{message.text}</div>
        <span className="message-time">{formatTime(message.time)}</span>
      </div>
    </div>
  );
}
