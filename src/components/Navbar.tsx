import React, { useState } from 'react';
import { MessageSquare } from "lucide-react";
import { IoBarChartOutline } from "react-icons/io5";
import "./Navbar.css";

interface MenuItem {
  title: string;
  children?: string[];
}

const menuData: MenuItem[] = [
  {
    title: 'Home',
    children: []
  },
  {
    title: 'Trading',
    children: []
  },
  {
    title: 'Education',
    children: [
      'How to Start',
      'First Steps and Simple Strategies',
      'Skill Development',
      'Recovery & Growth',
      'Advanced Trading Strategies'
    ]
  },
  {
    title: 'Company',
    children: []
  }
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(['Education']);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleExpand = (title: string) => {
    if (expandedItems.includes(title)) {
      setExpandedItems(expandedItems.filter(item => item !== title));
    } else {
      setExpandedItems([...expandedItems, title]);
    }
  };

  return (
    <>
      <nav className="navbar">
        {/* Left section - Hamburger Menu and Online Chat */}
        <div className="navbar-left">
          {/* Custom Hamburger Button */}
          <div className="hamburger-container">
            <button className="hamburger-btn" onClick={toggleMenu}>
              <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
              <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
              <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            </button>
          </div>
          
          <div className="uk-flag"></div>
          
          <button className="navbar-button">
            <MessageSquare size={16} />
            Online chat
          </button>
        </div>

        {/* Center - Logo */}
        <div className="logo-c">
          <div className="logo">
            <IoBarChartOutline />
          </div>
          <h2>StockSphere</h2>
        </div>

        {/* Right section - Auth buttons */}
        <div className="navbar-right">
          <button className="login-btn">Login</button>
          <button className="register-btn">Register</button>
        </div>
      </nav>

      {/* Hamburger Menu Overlay */}
      <div className={`menu-overlay ${isMenuOpen ? 'active' : ''}`}>
        {/* Close Button */}
        <button className="close-btn" onClick={toggleMenu}>
          ×
        </button>

        {/* StockSphere Logo */}
        <div className="menu-logo">
          <div className="logo-icon">
            <IoBarChartOutline size={24} />
          </div>
          <span className="logo-text">StockSphere</span>
        </div>

        {/* Menu Items */}
        <div className="menu-items">
          {menuData.map((item, index) => (
            <div key={index} className="menu-item">
              <div 
                className="menu-item-title"
                onClick={() => item.children && item.children.length > 0 ? toggleExpand(item.title) : null}
                style={{ cursor: item.children && item.children.length > 0 ? 'pointer' : 'default' }}
              >
                {item.title}
                {item.children && item.children.length > 0 && (
                  <span className={`expand-arrow ${expandedItems.includes(item.title) ? 'expanded' : ''}`}>
                    ▼
                  </span>
                )}
              </div>
              
              {item.children && item.children.length > 0 && (
                <div className={`submenu ${expandedItems.includes(item.title) ? 'expanded' : ''}`}>
                  {item.children.map((child, childIndex) => (
                    <div key={childIndex} className="submenu-item">
                      {child}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Payment Icons */}
        <div className="payment-icons">
          <span className="verified-text">Verified by</span>
          <div className="payment-methods">
            <div className="payment-icon visa">VISA</div>
            <div className="payment-icon mastercard">MasterCard SecureCode</div>
            <div className="payment-icon ssl">SSL</div>
            <div className="payment-icon secure-3d">3D SECURE</div>
            <div className="payment-icon paypass">paypass</div>
          </div>
        </div>
      </div>

      {/* Menu Backdrop */}
      {isMenuOpen && (
        <div 
          className="menu-backdrop" 
          onClick={toggleMenu}
        />
      )}
    </>
  );
};

export default Navbar;