import { Plane } from "lucide-react";

const suggestions = [
  "Book a flight to Calgary",
  "I need a round trip ticket",
  "Find flights from London",
];

export default function EmptyState({ onSuggestionClick }) {
  return (
    <div className="chat-empty">
      <div className="empty-icon">
        <Plane size={22} />
      </div>
      <h3>How can I help you today?</h3>
      <p>
        I can help you search for flights, check availability, and book tickets.
        Just type your request below or pick a suggestion.
      </p>
      <div className="quick-actions">
        {suggestions.map((text) => (
          <button key={text} className="chip" onClick={() => onSuggestionClick(text)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
