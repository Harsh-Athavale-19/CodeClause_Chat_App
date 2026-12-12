import { useState } from "react";
import socket from "../../socket";
import Chats from "../Chats/Chats";
import ServerStatus from "../ServerStatus/ServerStatus";
import "./Login.css";

const STEPS = [
  { icon: "fa-user", title: "Pick a name", text: "No account or password needed." },
  { icon: "fa-door-open", title: "Choose a room", text: "Type any ID, or roll a random one." },
  { icon: "fa-paper-plane", title: "Invite and chat", text: "Friends join with the same Room ID." },
];

const Login = () => {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [loginDetails, setLoginDetails] = useState(null);
  const [serverState, setServerState] = useState("connecting");
  const isReady = serverState === "connected";

  const submitForm = (e) => {
    e.preventDefault();
    const cleanName = username.trim();
    const cleanRoom = room.trim();
    if (!isReady || !cleanName || !cleanRoom) return;

    setLoginDetails({ username: cleanName, room: cleanRoom });
    setUsername("");
    setRoom("");
  };

  const randomRoom = () => setRoom(`room-${Math.random().toString(36).slice(2, 7)}`);

  const handleLogout = () => setLoginDetails(null);

  if (loginDetails) {
    return (
      <Chats
        socket={socket}
        username={loginDetails.username}
        room={loginDetails.room}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <main className="login_page">
      <ServerStatus onChange={setServerState} />

      <div className="login_shell">
        <section className="intro">
          <p className="brand">
            <i className="fa-solid fa-comments" aria-hidden="true"></i> One Chat
          </p>
          <h2>Same room, instant conversation.</h2>

          <div className="demo_chat" aria-hidden="true">
            <p className="bubble">Join room “demo” 👋</p>
            <p className="bubble mine">I’m in!</p>
            <p className="bubble typing">
              <span></span>
              <span></span>
              <span></span>
            </p>
          </div>

          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <i className={`fa-solid ${step.icon}`} aria-hidden="true"></i>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="join">
          <h1>Join a chat</h1>
          <form onSubmit={submitForm}>
            <label htmlFor="username">Your name</label>
            <div className="field">
              <i className="fa-solid fa-user" aria-hidden="true"></i>
              <input
                id="username"
                type="text"
                autoComplete="off"
                maxLength={20}
                placeholder="e.g. Priya"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <label htmlFor="room_id">Room ID</label>
            <div className="field">
              <i className="fa-solid fa-hashtag" aria-hidden="true"></i>
              <input
                id="room_id"
                type="text"
                autoComplete="off"
                maxLength={30}
                placeholder="e.g. demo"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                required
              />
              <button type="button" className="dice" onClick={randomRoom} aria-label="Random Room ID" title="Random Room ID">
                <i className="fa-solid fa-dice" aria-hidden="true"></i>
              </button>
            </div>

            <button id="login_btn" type="submit" disabled={!isReady}>
              {isReady ? "Join chat" : serverState === "failed" ? "Server unavailable" : "Waiting for server…"}
              <i
                className={`fa-solid ${isReady ? "fa-arrow-right" : serverState === "failed" ? "fa-plug-circle-xmark" : "fa-circle-notch fa-spin"}`}
                aria-hidden="true"
              ></i>
            </button>
          </form>
          <p className="tip">
            <i className="fa-solid fa-lightbulb" aria-hidden="true"></i>
            Testing alone? Open a second tab and join the same room with another name.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Login;
