# One Chat: Client

The React front end of One Chat, a real-time, room-based chat app. Enter a name and a Room ID to chat with everyone in the same room. No account needed.

## Features

- Join form with a built-in quick guide
- Random Room ID generator
- Real-time chat screen with a list of users in the room
- Join and leave notifications
- Server connection status with auto-retry
- Responsive, animated UI

## Tech Stack

- React 18
- Vite
- Socket.io Client
- Axios
- Plain CSS and Font Awesome icons

## Getting Started

You need Node.js 16 or later. Run these inside the `client` folder:

```bash
npm install
cp .env.example .env
npm run dev
```

The app runs at http://localhost:5173.

## Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_SERVER_URL` | Chat server URL, without a trailing slash |

If it is not set, the app uses the hosted server.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with ESLint |

## Folder Structure

```
src/
├── assets/          Color variables
├── components/
│   ├── Chats/       Chat screen
│   ├── Login/       Join form and quick guide
│   ├── Messages/    Message list and input
│   ├── Navbar/      Top bar
│   ├── ServerStatus/  Connection indicator
│   └── Sidebar/     Room and user list
├── App.jsx          Root component
├── main.jsx         Entry point
├── config.js        Server URL
└── socket.js        Socket.io instance
```