import { useRef, useEffect } from "react";
import MessageBubble from "../components/MessageBubble";
import TypingIndicator from "../components/TypingIndicator";
import EmptyState from "../components/EmptyState";
import ChatInput from "../components/ChatInput";
import Navbar from "../layout/Navbar";
import "../styles/chat.css";

export default function ChatPage({
  messages,
  isTyping,
  isConnected,
  onSend,
  onClearChat,
  onMobileMenuToggle,
}) {
  const chatEndRef = useRef(null);

  // scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // filter out the welcome message from empty state check
  // if only welcome msg exists, still show empty state with it
  const hasUserMessages = messages.some((m) => m.sender === "user");

  return (
    <div className="chat-page">
      <Navbar onMobileMenuToggle={onMobileMenuToggle} onClearChat={onClearChat} />

      {!hasUserMessages ? (
        <>
          {/* show any bot welcome messages above empty state */}
          {messages.length > 0 && (
            <div className="chat-messages">
              <div className="messages-container">
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
              </div>
            </div>
          )}
          {messages.length === 0 && <EmptyState onSuggestionClick={onSend} />}
        </>
      ) : (
        <div className="chat-messages">
          <div className="messages-container">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={chatEndRef} />
          </div>
        </div>
      )}

      <ChatInput onSend={onSend} disabled={!isConnected} />
    </div>
  );
}
