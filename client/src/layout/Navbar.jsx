import { Menu, RotateCcw } from "lucide-react";
import "../styles/navbar.css";

export default function Navbar({ onMobileMenuToggle, onClearChat }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="mobile-menu-btn" onClick={onMobileMenuToggle}>
          <Menu size={20} />
        </button>
        <h1 className="navbar-title">Flight Assistant</h1>
        <span className="navbar-subtitle">Powered by Dialogflow ES</span>
      </div>

      <div className="navbar-right">
        <button className="icon-btn" onClick={onClearChat} title="New conversation">
          <RotateCcw size={16} />
        </button>
        <div className="avatar">U</div>
      </div>
    </header>
  );
}
