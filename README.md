# LLM Interface

A minimalist chat interface for Claude AI built with Next.js 14, React, and Tailwind CSS.

## Features

- 🎨 Clean, minimalist UI design
- 💬 Real-time streaming responses from Claude Haiku
- 📝 Conversation history with localStorage persistence
- 🌓 Dark mode support
- 📱 Responsive design
- ⌨️ Keyboard shortcuts (Enter to send, Shift+Enter for new line)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude Haiku API
- **Markdown**: react-markdown

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd LLM_interface
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your Anthropic API key to `.env`:
```
ANTHROPIC_API_KEY=your_api_key_here
```

### Running the Application

Development mode:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Production build:
```bash
npm run build
npm start
```

## Project Structure

```
LLM_interface/
├── src/
│   ├── app/
│   │   ├── api/chat/          # Claude API route
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Main page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ChatWindow.tsx     # Main chat container
│   │   ├── MessageList.tsx    # Message display
│   │   ├── MessageInput.tsx   # Input field
│   │   ├── Sidebar.tsx        # Left sidebar
│   │   └── ChatHistory.tsx    # Conversation history
│   ├── contexts/
│   │   └── ChatContext.tsx    # State management
│   ├── types/
│   │   └── chat.ts            # TypeScript types
│   └── lib/
│       └── storage.ts         # LocalStorage utilities
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Usage

1. **Start a new conversation**: Click the "New Chat" button in the sidebar
2. **Send a message**: Type your message and press Enter (or click Send)
3. **View history**: All conversations are saved in the sidebar
4. **Switch conversations**: Click on any conversation in the history
5. **Delete conversations**: Hover over a conversation and click the delete icon

## Features in Detail

### Conversation Management
- Create unlimited conversations
- Auto-generated titles from first message
- Persistent storage using localStorage
- Easy switching between conversations

### Message Display
- Markdown rendering for formatted responses
- Code syntax highlighting
- Smooth auto-scrolling
- Loading indicators

### User Experience
- Minimalist, distraction-free interface
- Keyboard shortcuts for efficiency
- Responsive design for mobile and desktop
- Dark mode that respects system preferences

## License

See LICENSE file for details.
