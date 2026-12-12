import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import Messages from "../Messages/Messages";
import "./Chats.css";

const Chats = ({ socket, username, room, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(socket.connected);

  // Connect + join the room once (and again after every reconnect,
  // because the server forgets the user when the socket drops).
  useEffect(() => {
    const join = () => {
      setIsConnected(true);
      socket.emit("join_room", { username, room });
    };
    const markOffline = () => setIsConnected(false);

    socket.on("connect", join);
    socket.on("disconnect", markOffline);
    socket.on("connect_error", markOffline);

    if (socket.connected) join();
    else socket.connect();

    return () => {
      socket.off("connect", join);
      socket.off("disconnect", markOffline);
      socket.off("connect_error", markOffline);
      socket.disconnect();
    };
  }, [socket, username, room]);

  // Close the mobile drawer with the Escape key
  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && setSidebarOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  return (
    <div className="chat_app">
      <Navbar
        room={room}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        onLogout={onLogout}
      />
      {!isConnected && (
        <div className="connection_banner" role="status">
          <i className="fas fa-circle-notch fa-spin"></i> Connecting to server…
        </div>
      )}
      <div className="chat_body">
        <Sidebar
          socket={socket}
          username={username}
          room={room}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <Messages socket={socket} username={username} />
      </div>
    </div>
  );
};

export default Chats;

Chats.propTypes = {
  socket: PropTypes.object.isRequired,
  username: PropTypes.string.isRequired,
  room: PropTypes.string.isRequired,
  onLogout: PropTypes.func.isRequired,
};
