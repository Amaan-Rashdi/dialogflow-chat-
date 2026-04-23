import { useState, useEffect, useRef, useCallback } from "react";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8080";

export default function useWebSocket() {
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const ws = useRef(null);
  const reconnectTimeout = useRef(null);
  const retryCount = useRef(0);

  const connect = useCallback(() => {
    try {
      const socket = new WebSocket(WS_URL);

      socket.onopen = () => {
        console.log("WS connected");
        setIsConnected(true);
        retryCount.current = 0;
      };

      socket.onmessage = (e) => {
        const data = JSON.parse(e.data);
        setIsTyping(false);

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            text: data.text,
            sender: data.type === "error" ? "bot" : data.type,
            time: new Date(),
          },
        ]);
      };

      socket.onclose = () => {
        console.log("WS disconnected");
        setIsConnected(false);

        // exponential backoff for reconnect (max 15s)
        const delay = Math.min(1000 * 2 ** retryCount.current, 15000);
        retryCount.current += 1;

        reconnectTimeout.current = setTimeout(() => {
          console.log("Reconnecting...");
          connect();
        }, delay);
      };

      socket.onerror = (err) => {
        console.error("WS error", err);
      };

      ws.current = socket;
    } catch (err) {
      console.error("Failed to create WS:", err);
    }
  }, []);

  const sendMessage = useCallback((text) => {
    if (!ws.current || ws.current.readyState !== WebSocket.OPEN) return;

    // add user msg immediately
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        text,
        sender: "user",
        time: new Date(),
      },
    ]);

    // show typing indicator
    setIsTyping(true);

    ws.current.send(JSON.stringify({ text }));
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  useEffect(() => {
    connect();
    return () => {
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);
      if (ws.current) ws.current.close();
    };
  }, [connect]);

  return { messages, sendMessage, clearMessages, isConnected, isTyping };
}
