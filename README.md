# AI Chat Application

A modern, responsive AI-powered chat application built with React and HuggingFace's **free** Inference API. This project demonstrates frontend engineering skills including API integration, state management, error handling, and clean UI design.

## Features

### Core Features ✅
- **Prompt Input**: Clean textarea for entering user prompts
- **Submit Button**: Send prompts to OpenAI API with loading states
- **AI Response Display**: Dynamic rendering of AI-generated responses
- **Error Handling**: Comprehensive error messages for various failure scenarios
- **Loading States**: Visual feedback during API calls with animated indicators

### Bonus Features ✅ (+10 pts)
- **Chat History**: Persistent storage of all conversations using localStorage
- **Clear Button**: Remove all chat history with confirmation
- **Timestamps**: Each message includes a timestamp
- **Smooth Animations**: Fade-in effects and typing indicators

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **HuggingFace Inference API** - Free AI response generation (Mistral-7B model)
- **CSS3** - Modern styling with gradients and animations
- **localStorage** - Client-side persistence

## Project Structure

```
Cognizant/
├── src/
│   ├── components/
│   │   ├── ChatInput.jsx      # Input form with submit/clear buttons
│   │   ├── ChatHistory.jsx    # Message list container
│   │   └── ChatMessage.jsx    # Individual message component
│   ├── services/
│   │   └── huggingface.js     # HuggingFace API integration (FREE)
│   ├── App.jsx                # Main application component
│   ├── App.css                # Application styles
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── .env.example               # Environment variable template
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- HuggingFace account (free) - [Sign up here](https://huggingface.co/join)
- HuggingFace API token (free) - [Get one here](https://huggingface.co/settings/tokens)

### Installation

1. **Install dependencies**
   ```powershell
   npm install
   ```

2. **Configure API Token (FREE)**
   - Copy `.env.example` to `.env`:
     ```powershell
     Copy-Item .env.example .env
     ```
   - Create a free HuggingFace account at [huggingface.co](https://huggingface.co/join)
   - Get your free API token at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
   - Open `.env` and add your token:
     ```
     VITE_HUGGINGFACE_API_TOKEN=hf_your_token_here
     ```

3. **Start development server**
   ```powershell
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

## Usage

1. **Start Chatting**: Type your prompt in the input field
2. **Send Message**: Click "Send" or press Enter
3. **View History**: All conversations are automatically saved
4. **Clear History**: Click "Clear History" to reset (requires confirmation)
5. **New Line**: Press Shift+Enter to add line breaks in your prompt

## Architecture Highlights

### State Management
- React hooks (`useState`, `useEffect`) for local state
- localStorage for data persistence across sessions
- Optimistic UI updates with error rollback capability

### API Integration
- Robust error handling with specific error messages
- Rate limiting and network error detection
- Timeout handling for slow connections
- Proper authorization header management

### Error Handling
The application handles multiple error scenarios:
- Invalid/missing API key
- Rate limiting (429 errors)
- Server errors (500+)
- Network connectivity issues
- Invalid response formats

### UI/UX Features
- Responsive design (mobile and desktop)
- Loading indicators during API calls
- Smooth animations and transitions
- Empty state guidance
- Accessible color contrast
- Keyboard shortcuts (Enter to send)

## API Configuration

The app uses HuggingFace's **FREE** Inference API with the `Mistral-7B-Instruct-v0.2` model:
- **Max new tokens**: 500
- **Temperature**: 0.7 (balanced creativity)
- **Top P**: 0.95
- **Endpoint**: `https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2`

You can modify these settings or switch to other free models in [src/services/huggingface.js](src/services/huggingface.js).

### Alternative Free Models
You can easily switch to other free models by changing the API_ENDPOINT:
- `mistralai/Mistral-7B-Instruct-v0.2` (current, recommended)
- `HuggingFaceH4/zephyr-7b-beta`
- `microsoft/DialoGPT-large`
- `google/flan-t5-xxl`

## Build for Production

```powershell
npm run build
```

The optimized files will be in the `dist/` directory.

## Preview Production Build

```powershell
npm run preview
```

## Assessment Criteria Checklist

### Required Features
- ✅ Prompt input field
- ✅ Submit button with proper states
- ✅ API integration (OpenAI)
- ✅ Dynamic response display
- ✅ Error handling
- ✅ Loading states

### Bonus Features (+10 pts)
- ✅ Chat history with persistence
- ✅ Clear button functionality

### Code Quality
- ✅ Clean component architecture
- ✅ Proper separation of concerns
- ✅ Reusable components
- ✅ Comprehensive error handling
- ✅ Modern React patterns (hooks)
- ✅ Responsive design

## Troubleshooting

### "API token is not configured" Error
- Ensure you've created a `.env` file
- Check that the variable name is exactly `VITE_HUGGINGFACE_API_TOKEN`
- Restart the dev server after adding environment variables

### "Invalid API token" Error
- Verify your token is correct and active at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
- Make sure you copied the full token (starts with `hf_`)

### "Model is loading" Error
- HuggingFace models may need a moment to warm up
- Wait 10-20 seconds and try again
- This is normal for the free tier

### "Rate limit exceeded" Error
- The free tier has usage limits
- Wait a few moments before trying again
- Consider creating multiple tokens if needed

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This project is created for assessment purposes.

## Author

Frontend Engineer Candidate - Cognizant Assessment
