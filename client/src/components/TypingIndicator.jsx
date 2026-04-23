import { Plane } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="typing-indicator">
      <div className="message-avatar bot">
        <Plane size={14} />
      </div>
      <div className="typing-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
