import io from "socket.io-client";
import { SERVER_URL } from "./config";

// The connection is opened only after the user logs in (see Chats.jsx)
const socket = io(SERVER_URL, { autoConnect: false });

export default socket;
