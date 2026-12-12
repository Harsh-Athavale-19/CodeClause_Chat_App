import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import ScrollToBottom from "react-scroll-to-bottom";
import "./Messages.css";

const formatTime = (timestamp) =>
  new Date(timestamp).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const makeId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const Messages = ({ socket, username }) => {
  const [messageList, setMessageList] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");

  const sendMessage = (e) => {
    e.preventDefault();
    const text = currentMessage.trim();
    if (!text) return;

    // The server decides the author and room; we only send the text.
    socket.emit("send_message", { message: text });
    setMessageList((list) => [
      ...list,
      { id: makeId(), author: username, message: text, timestamp: Date.now(), type: "user" },
    ]);
    setCurrentMessage("");
  };

  useEffect(() => {
    const addMessage = (data) => setMessageList((list) => [...list, data]);

    socket.on("receive_message", addMessage);
    socket.on("notification", addMessage);
    return () => {
      socket.off("receive_message", addMessage);
      socket.off("notification", addMessage);
    };
  }, [socket]);

  const getKind = (m) => {
    if (m.type === "bot") return "bot";
    return m.author === username ? "you" : "other";
  };

  return (
    <section className="chat_section">
      <ScrollToBottom
        className="chat-messages"
        scrollViewClassName="chat-scroll"
        mode="bottom"
      >
        {messageList.map((m) => {
          const kind = getKind(m);
          return (
            <div key={m.id} className={`message ${kind}`}>
              <p className="meta">
                {kind === "you" ? "You" : m.author}
                <span>{formatTime(m.timestamp)}</span>
              </p>
              <p className="text">{m.message}</p>
            </div>
          );
        })}
      </ScrollToBottom>

      {/* Send Message */}
      <form className="msg-field-container" onSubmit={sendMessage}>
        <div className="msg_field">
          <label htmlFor="message_input" className="sr_only">
            Message
          </label>
          <input
            id="message_input"
            type="text"
            placeholder="Enter Message..."
            autoComplete="off"
            maxLength={1000}
            value={currentMessage}
            onChange={(event) => setCurrentMessage(event.target.value)}
          />
          <button id="send_btn" type="submit" aria-label="Send message">
            <span className="send_text">Send</span>
            <i className="fas fa-paper-plane send_icon" aria-hidden="true"></i>
          </button>
        </div>
      </form>
    </section>
  );
};

export default Messages;

Messages.propTypes = {
  socket: PropTypes.object.isRequired,
  username: PropTypes.string.isRequired,
};
