import React, { useState } from 'react';

function ChatInput({ onSubmit, onClear, disabled, hasMessages }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSubmit(input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="chat-input-container">
      <form onSubmit={handleSubmit} className="input-form">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your prompt here... (Press Enter to send, Shift+Enter for new line)"
          disabled={disabled}
          rows="3"
          className="input-field"
        />
        <div className="button-group">
          <button 
            type="submit" 
            disabled={disabled || !input.trim()}
            className="submit-button"
          >
            {disabled ? (
              <>
                <span className="spinner"></span>
                Sending...
              </>
            ) : (
              <>
                <span>➤</span>
                Send
              </>
            )}
          </button>
          {hasMessages && (
            <button 
              type="button" 
              onClick={onClear}
              disabled={disabled}
              className="clear-button"
            >
              <span>🗑️</span>
              Clear History
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ChatInput;
