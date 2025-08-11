import React, { useState } from 'react';
import './HamburgerMenu.css';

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

const HamburgerMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(['Education']); // Education is expanded by default

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleExpand = (title: string) => {
    if (expandedItems.includes(title)) {
      setExpandedItems(expandedItems.filter(item => item !== title));
    } else {
      setExpandedItems([...expandedItems, title]);
    }
  };

  return (
    <div className="hamburger-container">
      {/* Hamburger Button */}
      <button className="hamburger-btn" onClick={toggleMenu}>
        <span className={`hamburger-line ${isOpen ? 'active' : ''}`}></span>
        <span className={`hamburger-line ${isOpen ? 'active' : ''}`}></span>
        <span className={`hamburger-line ${isOpen ? 'active' : ''}`}></span>
      </button>

      {/* Menu Overlay */}
      <div className={`menu-overlay ${isOpen ? 'active' : ''}`}>
        {/* Close Button */}
        <button className="close-btn" onClick={toggleMenu}>
          ×
        </button>

        {/* ExpertOption Logo */}
        <div className="menu-logo">
          <div className="logo-icon">
            <div className="chart-bars">
              <div className="bar bar1"></div>
              <div className="bar bar2"></div>
              <div className="bar bar3"></div>
            </div>
          </div>
          <span className="logo-text">ExpertOption</span>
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
    </div>
  );
};

export default HamburgerMenu;