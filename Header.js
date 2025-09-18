import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Hello! How can we help you today?' }
  ]);

  const handleSend = () => {
    if (message.trim() === '') return;

    setChatMessages([...chatMessages, { sender: 'user', text: message }]);
    setMessage('');
  };

  return (
    <header className="header">
      <nav className="nav">
        {/* Nav Items */}
        <div className="nav-item">
          <span>About Us</span>
          <div className="dropdown">
            <Link to="/">Our Story</Link>
            <Link to="/">Team</Link>
            <Link to="/">Careers</Link>
          </div>
        </div>
        <div className="nav-item">
          <span>For Business</span>
          <div className="dropdown">
            <Link to="/">Solutions</Link>
            <Link to="/">Pricing</Link>
          </div>
        </div>
        <div className="nav-item">
          <span>For Landlords</span>
          <div className="dropdown">
            <Link to="/">Rental Management</Link>
            <Link to="/">Resources</Link>
          </div>
        </div>
        <div className="nav-item">
          <span>For Suppliers</span>
          <div className="dropdown">
            <Link to="/">Partner Program</Link>
            <Link to="/">Support</Link>
          </div>
        </div>
        <div className="nav-item">
          <span>Contact</span>
          <div className="dropdown">
            <Link to="/">Email Us</Link>
            <Link to="/">Locations</Link>
          </div>
        </div>

        {/* Let's Talk Button */}
        <button className="btn-talk" onClick={() => setShowChat(!showChat)}>
          Let's Talk
        </button>
      </nav>

      {/* Chat Box */}
      {showChat && (
        <div className="chat-box">
          <div className="chat-header">Chat with Us</div>
          <div className="chat-messages">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`chat-message ${msg.sender}`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input-container">
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </header>
  );
}
