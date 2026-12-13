# React Chat App with Socket.io

The React Chat App is created as part of the Internship Task 1 for CodeClause. It is a simple chat application built using React and Socket.io. The app allows users to log in using a username and room ID, and then participate in real-time chat with other users in the same room. The chat page displays the username, room ID, and a list of users currently in the room. Additionally, the app provides notifications when a user joins or leaves the chat room.

## Features

- Login with a username and room ID.
- Real-time chat functionality using Socket.io.
- Display of current username, room ID, and users in the room.
- Notifications for user join and leave events.

## Tech Stack

**Client:** React, Vite, plain responsive CSS (mobile, tablet, desktop)

**Server:** Express, Socket.io

## Running locally

```bash
# server (http://localhost:3011)
cd server && npm install && npm run dev

# client (http://localhost:5173)
cd client && npm install
cp .env.example .env      # then set VITE_SERVER_URL=http://localhost:3011
npm run dev
```

Server environment variables: `PORT` and `CLIENT_ORIGIN` (comma separated list of allowed client URLs;
localhost is allowed by default).

## Screenshots

#### Login Page
<img width="1919" height="1077" alt="image" src="https://github.com/user-attachments/assets/8ee02d8a-207c-4933-ace3-135d07eabccc" />


#### Chats Page 1
![Chats Page 1](https://github.com/Harsh-Athavale-19/CodeClause_Chat_App/assets/73172570/87c3dc9c-8704-4ae9-bfd2-84f347e05d33)

#### Chats Page 2
![Chats Page 2](https://github.com/Harsh-Athavale-19/CodeClause_Chat_App/assets/73172570/53dd850d-f6c8-4892-82f9-83b1106741db)

## Contributions

Contributions to this project are welcome. If you find any issues or would like to add new features, feel free to submit a pull request.

## License

This project is licensed under the [MIT License](https://choosealicense.com/licenses/mit/). Feel free to use and modify it as per your needs.
