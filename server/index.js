const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const dialogflow = require("@google-cloud/dialogflow");
const { v4: uuid } = require("uuid");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// websocket server - attached to same http server
const wss = new WebSocket.Server({ server });

// dialogflow setup
const projectId = process.env.DIALOGFLOW_PROJECT_ID;
const sessionClient = new dialogflow.SessionsClient({
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
});

// track sessions per connection
const sessions = new Map();

wss.on("connection", (ws) => {
  const sessionId = uuid();
  sessions.set(ws, sessionId);
  console.log(`Client connected | session: ${sessionId}`);

  ws.on("message", async (raw) => {
    try {
      const data = JSON.parse(raw);
      const userText = data.text;

      if (!userText || userText.trim() === "") {
        ws.send(JSON.stringify({ type: "error", text: "Empty message" }));
        return;
      }

      console.log(`[${sessionId}] User: ${userText}`);

      // get dialogflow response
      const botReply = await detectIntent(sessionId, userText);
      console.log(`[${sessionId}] Bot: ${botReply}`);

      ws.send(JSON.stringify({ type: "bot", text: botReply }));
    } catch (err) {
      console.error("Error handling message:", err);
      ws.send(
        JSON.stringify({
          type: "error",
          text: "Something went wrong. Please try again.",
        })
      );
    }
  });

  ws.on("close", () => {
    console.log(`Client disconnected | session: ${sessionId}`);
    sessions.delete(ws);
  });

  ws.on("error", (err) => {
    console.error("WS error:", err.message);
  });

  // welcome msg on connect
  ws.send(
    JSON.stringify({
      type: "bot",
      text: "Hi! I'm your flight booking assistant. How can I help you today?",
    })
  );
});

// dialogflow detect intent
async function detectIntent(sessionId, text) {
  const sessionPath = sessionClient.projectAgentSessionPath(
    projectId,
    sessionId
  );

  const request = {
    session: sessionPath,
    queryInput: {
      text: {
        text: text,
        languageCode: "en",
      },
    },
  };

  try {
    const [response] = await sessionClient.detectIntent(request);
    const result = response.queryResult;

    if (result.fulfillmentText) {
      return result.fulfillmentText;
    }
    return "Sorry, I didn't catch that. Could you rephrase?";
  } catch (err) {
    console.error("Dialogflow API error:", err.message);
    throw err;
  }
}

// health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    activeConnections: wss.clients.size,
    uptime: process.uptime(),
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server listening on :${PORT}`);
});
