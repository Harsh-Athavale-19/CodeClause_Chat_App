const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const { userJoin, getCurrentUser, getRoomUsers, userLeave } = require("./utils/users");
const formatMessage = require("./utils/messages");

const PORT = process.env.PORT || 3011;
const botName = "BOT";

const MAX_NAME_LENGTH = 20;
const MAX_ROOM_LENGTH = 30;
const MAX_MESSAGE_LENGTH = 1000;

// Comma separated list of allowed client origins.
// Localhost is included by default so local development works.
const allowedOrigins = (
  process.env.CLIENT_ORIGIN ||
  "https://chat-app-by-harsh-athavale.netlify.app,http://localhost:5173,http://localhost:4173,http://127.0.0.1:5173,http://127.0.0.1:4173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = express();
app.use(cors({ origin: allowedOrigins }));
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
  },
});

const cleanText = (value, maxLength) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

io.on("connection", (socket) => {
  socket.on("join_room", (payload) => {
    // Ignore duplicate joins from the same socket
    if (getCurrentUser(socket.id)) return;

    const username = cleanText(payload && payload.username, MAX_NAME_LENGTH);
    const room = cleanText(payload && payload.room, MAX_ROOM_LENGTH);
    if (!username || !room) return;

    // Join user to room
    const user = userJoin(socket.id, username, room);
    socket.join(user.room);

    // Welcome current user
    socket.emit("notification", formatMessage(botName, "Welcome to One Chat", "bot"));

    // Broadcast when a user connects
    socket.broadcast
      .to(user.room)
      .emit("notification", formatMessage(botName, `${user.username} has joined the chat`, "bot"));

    // Send users info
    io.to(user.room).emit("roomUsers", {
      users: getRoomUsers(user.room),
    });
  });

  socket.on("send_message", (data) => {
    // Only trust the server-side record of who the user is and where they are
    const user = getCurrentUser(socket.id);
    const text = cleanText(data && data.message, MAX_MESSAGE_LENGTH);
    if (!user || !text) return;

    socket.to(user.room).emit("receive_message", {
      ...formatMessage(user.username, text),
      room: user.room,
    });
  });

  socket.on("disconnect", () => {
    const user = userLeave(socket.id);

    if (user) {
      io.to(user.room).emit(
        "notification",
        formatMessage(botName, `${user.username} has left the chat`, "bot")
      );

      // Send users info
      io.to(user.room).emit("roomUsers", {
        users: getRoomUsers(user.room),
      });
    }
  });
});

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Status page - styled to match the One Chat client
app.get("/", (req, res) => {
  const origins = allowedOrigins
    .map((origin) => `<li><a href="${escapeHtml(origin)}">${escapeHtml(origin)}</a></li>`)
    .join("");

  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#7386ff" />
    <title>One Chat Server</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        min-height: 100dvh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem 1rem;
        font-family: "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif;
        background: linear-gradient(120deg, #2980b9, #8e44ad) fixed;
      }
      .card {
        width: 100%;
        max-width: 440px;
        background: #fff;
        border-radius: 10px;
        box-shadow: 10px 10px 15px rgba(0, 0, 0, 0.05);
        overflow: hidden;
      }
      .card h1 {
        margin: 0;
        padding: 20px 0;
        text-align: center;
        font-size: clamp(1.4rem, 5vw, 1.9rem);
        border-bottom: 1px solid silver;
      }
      .content { padding: 1.5rem clamp(1.25rem, 8vw, 2.5rem) 2rem; }
      .status {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        font-weight: 600;
        margin-bottom: 1.5rem;
      }
      .dot {
        width: 1.2em;
        height: 1.2em;
        border-radius: 50%;
        background: #70e000;
        box-shadow: 0 0 0 0 rgba(112, 224, 0, 0.6);
        animation: pulse 2s infinite;
      }
      @keyframes pulse {
        70% { box-shadow: 0 0 0 12px rgba(112, 224, 0, 0); }
        100% { box-shadow: 0 0 0 0 rgba(112, 224, 0, 0); }
      }
      h2 { margin: 0 0 0.4rem; font-size: 0.95rem; color: #777; font-weight: 500; }
      .value { margin: 0 0 1.25rem; font-weight: 600; overflow-wrap: anywhere; }
      ul { margin: 0 0 1.5rem; padding-left: 1.1rem; }
      li { margin-bottom: 0.3rem; overflow-wrap: anywhere; }
      a { color: #2691d9; }
      .btn {
        display: block;
        text-align: center;
        text-decoration: none;
        height: 46px;
        line-height: 46px;
        border-radius: 25px;
        background: #2691d9;
        color: #fff;
        font-weight: 700;
        letter-spacing: 1px;
        transition: 0.3s;
      }
      .btn:hover { filter: brightness(1.1); }
      @media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
    </style>
  </head>
  <body>
    <main class="card">
      <h1>ONE CHAT SERVER</h1>
      <div class="content">
        <div class="status"><span class="dot"></span> Server Active</div>
        <h2>Port</h2>
        <p class="value">${escapeHtml(PORT)}</p>
        <h2>Allowed client URLs</h2>
        <ul>${origins}</ul>
        <a class="btn" href="/status">VIEW STATUS (JSON)</a>
      </div>
    </main>
  </body>
</html>`);
});

app.get("/status", (req, res) => {
  res.json({ server: "active" });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
