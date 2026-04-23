import { useState } from "react";
import {
  MessageSquare,
  Plane,
  Clock,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  HelpCircle,
} from "lucide-react";
import "../styles/sidebar.css";

const navItems = [
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "bookings", label: "My Bookings", icon: Plane },
  { id: "history", label: "History", icon: Clock },
];

const bottomItems = [
  { id: "help", label: "Help & FAQ", icon: HelpCircle },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ isConnected, collapsed, onToggle, mobileOpen }) {
  const [activeItem, setActiveItem] = useState("chat");

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      {/* brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Plane />
        </div>
        <span className="brand-name">SkyDesk</span>
      </div>

      {/* main nav */}
      <nav className="sidebar-nav">
        <span className="nav-section-label">Main</span>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeItem === item.id ? "active" : ""}`}
            onClick={() => setActiveItem(item.id)}
            title={collapsed ? item.label : undefined}
          >
            <item.icon />
            <span>{item.label}</span>
          </button>
        ))}

        <span className="nav-section-label">Support</span>
        {bottomItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeItem === item.id ? "active" : ""}`}
            onClick={() => setActiveItem(item.id)}
            title={collapsed ? item.label : undefined}
          >
            <item.icon />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* connection status */}
      <div className="status-indicator">
        <span className={`status-dot ${isConnected ? "connected" : "disconnected"}`} />
        <span className="status-text">
          {isConnected ? "Connected" : "Reconnecting..."}
        </span>
      </div>

      {/* collapse button */}
      <div className="sidebar-toggle">
        <button onClick={onToggle}>
          {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}
