import { Menu, MessageSquare } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left section - Menu and Online Chat */}
      <div className="navbar-left">
        <button className="navbar-button">
          <Menu size={20} />
        </button>
        
        <div className="uk-flag"></div>
        
        <button className="navbar-button">
          <MessageSquare size={16} />
          Online chat
        </button>
      </div>

      {/* Center - Logo */}
      <div className="logo">
        <div className="logo-bars">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="logo-bar"></div>
          ))}
        </div>
      </div>

      {/* Right section - Auth buttons */}
      <div className="navbar-right">
        <button className="login-btn">Login</button>
        <button className="register-btn">Register</button>
      </div>
    </nav>
  );
};

export default Navbar;