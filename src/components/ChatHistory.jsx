import React from 'react';
import ChatMessage from './ChatMessage';

function ChatHistory({ messages, loading }) {
  return (
    <div className="chat-history">
      {messages.length === 0 && !loading ? (
        <div className="empty-state">
          <div className="empty-icon">💬</div>
          <h2>Start a conversation</h2>
          <p>Enter a prompt below to get started with AI assistance</p>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {loading && (
            <div className="message assistant loading-message">
              <div className="message-avatar">🤖</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ChatHistory;
