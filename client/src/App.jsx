import { useState } from "react";
import Sidebar from "./layout/Sidebar";
import ChatPage from "./pages/ChatPage";
import useWebSocket from "./hooks/useWebSocket";

export default function App() {
  const { messages, sendMessage, clearMessages, isConnected, isTyping } = useWebSocket();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileToggle = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      <Sidebar
        isConnected={isConnected}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
      />

      {/* overlay for mobile sidebar */}
      {mobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <ChatPage
        messages={messages}
        isTyping={isTyping}
        isConnected={isConnected}
        onSend={sendMessage}
        onClearChat={clearMessages}
        onMobileMenuToggle={handleMobileToggle}
      />
    </>
  );
}
