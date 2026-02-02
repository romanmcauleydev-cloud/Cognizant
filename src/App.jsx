import React, { useState, useEffect } from 'react';
import ChatHistory from './components/ChatHistory';
import ChatInput from './components/ChatInput';
import { sendMessageToAI } from './services/huggingface';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load chat history from localStorage on component mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('chatHistory');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        console.error('Failed to load chat history:', e);
      }
    }
  }, []);

  // Save chat history to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('chatHistory', JSON.stringify(messages));
    }
  }, [messages]);

  const handleSubmit = async (prompt) => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    // Add user message to chat
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: prompt,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setError(null);
    setLoading(true);

    try {
      // Call OpenAI API
      const response = await sendMessageToAI(prompt);

      // Add AI response to chat
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setError(err.message || 'Failed to get response from AI');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all chat history?')) {
      setMessages([]);
      localStorage.removeItem('chatHistory');
      setError(null);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Cognizant AI Assistant</h1>
          <p className="subtitle">Frontend Engineer Assessment - AI-Powered Chat Interface</p>
        </header>

        <div className="chat-container">
          <ChatHistory messages={messages} loading={loading} />
          
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <ChatInput 
            onSubmit={handleSubmit} 
            onClear={handleClear}
            disabled={loading}
            hasMessages={messages.length > 0}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
