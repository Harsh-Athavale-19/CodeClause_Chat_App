const crypto = require("crypto");

// Timestamps are sent as epoch milliseconds so every client can format
// them in its own timezone (the server may run in UTC).
const formatMessage = (username, text, type = "user") => {
  return {
    id: crypto.randomUUID(),
    author: username,
    message: text,
    timestamp: Date.now(),
    type, // "user" | "bot"
  };
};

module.exports = formatMessage;
