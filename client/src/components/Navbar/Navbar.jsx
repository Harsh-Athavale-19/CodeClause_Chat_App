import PropTypes from "prop-types";
import "./Navbar.css";

const Navbar = ({ room, sidebarOpen, onToggleSidebar, onLogout }) => {
  return (
    <nav className="top_nav">
      <div className="nav_left">
        <button
          type="button"
          className="menu_btn"
          onClick={onToggleSidebar}
          aria-label="Toggle room details"
          aria-expanded={sidebarOpen}
          aria-controls="side_bar"
        >
          <i className="fas fa-bars"></i>
        </button>
        <span className="brand">ONE CHAT</span>
      </div>
      <span className="nav_room" title={room}>
        # {room}
      </span>
      <button type="button" className="logout_btn" onClick={onLogout}>
        LOGOUT
      </button>
    </nav>
  );
};

export default Navbar;

Navbar.propTypes = {
  room: PropTypes.string.isRequired,
  sidebarOpen: PropTypes.bool.isRequired,
  onToggleSidebar: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired,
};
