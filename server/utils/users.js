const users = [];

// Join user to chat
function userJoin(id, username, room) {
  // Never keep two entries for the same socket
  const existing = users.findIndex((user) => user.id === id);
  if (existing !== -1) users.splice(existing, 1);

  const user = { id, username, room };
  users.push(user);
  return user;
}

// Get the user that belongs to a socket
function getCurrentUser(id) {
  return users.find((user) => user.id === id);
}

// User leaves Chat
function userLeave(id) {
  const index = users.findIndex((user) => user.id === id);

  if (index !== -1) {
    return users.splice(index, 1)[0];
  }
}

// Get Room users
function getRoomUsers(room) {
  return users.filter((user) => user.room === room);
}

module.exports = {
  userJoin,
  userLeave,
  getCurrentUser,
  getRoomUsers,
};
