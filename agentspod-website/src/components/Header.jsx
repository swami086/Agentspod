import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import Logo from './Logo';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo-link">
          <Logo />
        </Link>

        <nav className="nav">
          <div className="nav-item-group">
            <Link to="/services" className="nav-link">Solutions <span className="chevron">⌄</span></Link>

            <div className="mega-menu">
              <div className="mega-menu-content">
                <div className="mega-menu-column">
                  <h4 className="mega-menu-heading">OFFERINGS</h4>
                  <Link to="/services/#workflows" className="mega-menu-item">
                    <div className="item-title">Agentic Workflows</div>
                    <div className="item-desc">End-to-end automation of complex business processes.</div>
                  </Link>
                  <Link to="/services/#pods" className="mega-menu-item">
                    <div className="item-title">AI Engineering Pods</div>
                    <div className="item-desc">Dedicated teams to accelerate your development cycles.</div>
                  </Link>
                  <Link to="/services/#llms" className="mega-menu-item">
                    <div className="item-title">Custom LLMs</div>
                    <div className="item-desc">Training and fine-tuning models on your data.</div>
                  </Link>
                </div>

                <div className="mega-menu-column">
                  <h4 className="mega-menu-heading">INDUSTRIES</h4>
                  <Link to="/industries/#finance" className="mega-menu-item">
                    <div className="item-title">Finance & Fintech</div>
                    <div className="item-desc">Automated compliance, fraud detection, and analysis.</div>
                  </Link>
                  <Link to="/industries/#healthcare" className="mega-menu-item">
                    <div className="item-title">Healthcare</div>
                    <div className="item-desc">Patient data processing and diagnostic assistance.</div>
                  </Link>
                  <Link to="/industries/#logistics" className="mega-menu-item">
                    <div className="item-title">Supply Chain</div>
                    <div className="item-desc">Predictive logistics and inventory management.</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link to="/industries" className="nav-link">Industries</Link>
          <Link to="/community" className="nav-link">Community</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="#" className="nav-link">Resources</Link>
        </nav>

        <div className="header-actions">
          <Link to="/community" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '14px' }}>Join Us</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
