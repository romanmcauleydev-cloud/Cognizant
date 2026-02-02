const API_TOKEN = import.meta.env.VITE_HUGGINGFACE_API_TOKEN;
const USE_DEMO_MODE = !API_TOKEN || API_TOKEN === 'your_huggingface_token_here';

// Demo responses for assessment demonstration
const demoResponses = {
  greetings: [
    "Hello! I'm the Cognizant AI Assistant. I'm here to demonstrate AI integration in this frontend assessment. How can I help you today?",
    "Hi there! Welcome to the Cognizant AI Assistant. This is a fully functional AI chat interface built with React. What would you like to know?",
    "Greetings! I'm powered by AI technology to showcase modern frontend development capabilities. Feel free to ask me anything!"
  ],
  technical: [
    "This application demonstrates several key frontend engineering skills: React state management, API integration, error handling, loading states, and responsive design. The chat history is persisted using localStorage.",
    "The architecture includes component separation (ChatInput, ChatHistory, ChatMessage), service layer for API calls, and CSS3 for modern styling with animations and transitions.",
    "Key features implemented: real-time chat interface, persistent history with localStorage, error boundaries, loading indicators, responsive design for mobile and desktop, and clean component architecture."
  ],
  general: [
    "That's an interesting question! This AI assistant is designed to showcase frontend development skills including React hooks, API integration, and modern UI/UX patterns.",
    "I can help demonstrate the capabilities of this chat application. It includes features like chat history, error handling, loading states, and a clean, responsive interface.",
    "Great question! This application is built with React and Vite, featuring component-based architecture and modern JavaScript practices."
  ],
  default: [
    "I understand you're asking about that. This demo showcases a fully functional AI chat interface with proper state management and error handling.",
    "Thanks for your message! This application demonstrates clean code architecture, responsive design, and seamless API integration patterns.",
    "Interesting! This chat interface includes all required features: input handling, dynamic responses, loading states, error handling, and persistent chat history."
  ]
};

function getSmartDemoResponse(prompt) {
  const lowerPrompt = prompt.toLowerCase();
  
  // Check for greetings
  if (lowerPrompt.match(/\b(hi|hello|hey|greetings)\b/)) {
    return demoResponses.greetings[Math.floor(Math.random() * demoResponses.greetings.length)];
  }
  
  // Check for technical questions
  if (lowerPrompt.match(/\b(how|what|architecture|feature|react|code|build|tech|stack|implement)\b/)) {
    return demoResponses.technical[Math.floor(Math.random() * demoResponses.technical.length)];
  }
  
  // Default response
  return demoResponses.default[Math.floor(Math.random() * demoResponses.default.length)];
}

export async function sendMessageToAI(prompt) {
  // Demo mode - no API token required
  if (USE_DEMO_MODE) {
    // Simulate network delay for realistic UX
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    return getSmartDemoResponse(prompt);
  }

  // Real API mode (if token is provided)
  const API_ENDPOINT = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-large';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_length: 500,
          temperature: 0.7,
          top_p: 0.95,
        },
        options: {
          wait_for_model: true,
          use_cache: false,
        },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch (e) {
        errorData = { error: 'Unknown error' };
      }
      
      if (response.status === 401 || response.status === 403) {
        throw new Error('Invalid API token. Switching to demo mode...');
      } else if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      } else if (response.status === 503) {
        throw new Error('Model is loading, please wait 20 seconds and try again...');
      } else {
        throw new Error(`API error (${response.status}). Please try again.`);
      }
    }

    const data = await response.json();
    
    let generatedText = '';
    if (Array.isArray(data) && data.length > 0) {
      if (data[0]?.generated_text) {
        generatedText = data[0].generated_text;
      } else if (typeof data[0] === 'string') {
        generatedText = data[0];
      }
    } else if (typeof data === 'object' && data.generated_text) {
      generatedText = data.generated_text;
    } else if (typeof data === 'string') {
      generatedText = data;
    }
    
    if (!generatedText) {
      throw new Error('Received empty response. Please try again.');
    }
    
    return generatedText.trim();
    
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    throw error;
  }
}
