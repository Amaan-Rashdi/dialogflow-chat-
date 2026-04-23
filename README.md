# SkyDesk — Real-time Flight Booking Chat

A real-time chat application that connects a React frontend to Google Dialogflow ES through a Node.js WebSocket server. The user can have a natural conversation with a flight booking assistant — messages flow through WebSocket for instant communication.

## Architecture

```
┌──────────────┐    WebSocket     ┌──────────────────┐    HTTPS/gRPC    ┌───────────────┐
│  React Chat  │ ◄──────────────► │  Node.js Server  │ ◄──────────────► │ Dialogflow ES │
│  (Frontend)  │                  │  (Express + WS)  │                  │   (NLU Bot)   │
└──────────────┘                  └──────────────────┘                  └───────────────┘
```

**How it works:**
1. User types a message in the React chat UI
2. Message is sent to the Node.js server via WebSocket
3. Server forwards the message to Dialogflow ES using the `@google-cloud/dialogflow` SDK
4. Dialogflow processes the intent and returns a response
5. Server relays the response back to the client over the same WebSocket connection

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, Lucide Icons        |
| Backend    | Node.js, Express, ws (WebSocket)    |
| NLU        | Google Dialogflow ES                |
| Protocol   | WebSocket (client ↔ server), gRPC (server ↔ Dialogflow) |

## Project Structure

```
dialogflow-chat/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── ChatInput.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   └── TypingIndicator.jsx
│   │   ├── hooks/              # Custom React hooks
│   │   │   └── useWebSocket.js
│   │   ├── layout/             # Layout components
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/              # Page-level components
│   │   │   └── ChatPage.jsx
│   │   ├── styles/             # CSS files
│   │   │   ├── globals.css
│   │   │   ├── sidebar.css
│   │   │   ├── navbar.css
│   │   │   └── chat.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                     # Node.js backend
│   ├── index.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** v18+ installed
- A **Google Cloud** account with Dialogflow ES agent set up
- **Service account** JSON key with Dialogflow API access

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Amaan-Rashdi/dialogflow-chat-.git
cd dialogflow-chat
```

### 2. Set up Dialogflow ES

1. Go to [Dialogflow ES Console](https://dialogflow.cloud.google.com/)
2. Create a new agent (or import the provided zip)
3. Set up intents for flight booking:
   - `book.flight` — triggered when user wants to book a flight
   - Entities: `@sys.geo-city` for departure/destination, `@sys.number` for passengers
4. Enable fulfillment if using webhook responses
5. Download the **service account key** from Google Cloud Console:
   - Go to IAM & Admin → Service Accounts
   - Create a key (JSON format)
   - Save it as `service-account.json` in the `server/` folder

### 3. Set up the server

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` with your details:
```
DIALOGFLOW_PROJECT_ID=your-actual-project-id
GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
PORT=5000
```

Start the server:
```bash
npm run dev
```

### 4. Set up the client

Open a new terminal:
```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

### 5. Test the conversation

Try these messages in the chat:
- "I need to book a flight"
- "From London to Calgary"
- "Just one passenger in economy class"
- "Yes, that's right"

## Key Design Decisions

1. **WebSocket over HTTP polling** — Gives real-time bidirectional communication. No need for repeated HTTP requests.

2. **Session management** — Each WebSocket connection gets a unique Dialogflow session ID (UUID). This maintains conversation context per user.

3. **Reconnection with backoff** — Client automatically reconnects on disconnect using exponential backoff (up to 15s max). This handles network drops.

4. **Separation of concerns** — Frontend uses custom hooks for WebSocket logic, keeping components clean. Backend is a thin relay between WS and Dialogflow.

5. **Component architecture** — UI is split into layout (Sidebar, Navbar), components (MessageBubble, ChatInput), and pages (ChatPage) for maintainability.

## Error Handling

- **WebSocket disconnection**: Auto-reconnect with exponential backoff
- **Empty messages**: Validated on both client and server
- **Dialogflow API errors**: Caught and returned as user-friendly error messages
- **Connection status**: Visual indicator in the sidebar shows live connection state

## Demo Video Checklist

For the submission video, make sure to cover:
- [ ] Architecture overview (the 3 components and how they connect)
- [ ] WebSocket server walkthrough (how messages flow)
- [ ] End-to-end demo (full conversation with the bot)
- [ ] Error handling demo (disconnect/reconnect)

## License

This project was created as part of an evaluation test.
