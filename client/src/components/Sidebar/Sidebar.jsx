import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "./Sidebar.css";

const Sidebar = ({ socket, username, room, open, onClose }) => {
  const [usersList, setUsersList] = useState([]);

  useEffect(() => {
    // Get users info
    const onRoomUsers = ({ users }) => setUsersList(users);
    socket.on("roomUsers", onRoomUsers);
    return () => socket.off("roomUsers", onRoomUsers);
  }, [socket]);

  return (
    <>
      {open && <div className="sidebar_backdrop" onClick={onClose} aria-hidden="true" />}
      <aside id="side_bar" className={`side_bar ${open ? "open" : ""}`}>
        {/* Chat Details */}
        <section className="chat_details">
          <h3>
            <i className="fas fa-user"></i>
            <span>Name</span>
          </h3>
          <p className="detail_value">{username}</p>
          <h3>
            <i className="fas fa-comments"></i>
            <span>Room ID</span>
          </h3>
          <p className="detail_value" id="room-name">
            {room}
          </p>
        </section>

        {/* Users Logged */}
        <section className="users">
          <h3>
            <i className="fas fa-users"></i>
            <span>Users ({usersList.length})</span>
          </h3>
          <ul id="users">
            {usersList.map((user) => (
              <li key={user.id}>{user.username}</li>
            ))}
          </ul>
        </section>
      </aside>
    </>
  );
};

export default Sidebar;

Sidebar.propTypes = {
  socket: PropTypes.object.isRequired,
  username: PropTypes.string.isRequired,
  room: PropTypes.string.isRequired,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
