import React, { useState } from 'react';
import './ChatInterface.css';

export default function ChatInterface() {
  const [open, setOpen] = useState(false);

  const toggleChat = () => setOpen(!open);

  return (
    <>
      <button className="chat-btn" onClick={toggleChat}>
        Let's Talk
      </button>

      {open && (
        <div className="chat-box">
          <div className="chat-header">Hoop Tree Support</div>
          <div className="chat-messages">
            <div className="chat-message bot">Hello! Welcome to Hoop Tree.</div>
            <div className="chat-message user">Hi! I want to know more.</div>
            <div className="chat-message bot">Sure! We help you build trust and verify records securely.</div>
          </div>
        </div>
      )}
    </>
  );
}
