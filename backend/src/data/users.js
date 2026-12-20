// TEMPORARY "database": a plain JavaScript array that lives in memory.
// All users disappear whenever the server restarts. That is fine for learning.
const bcrypt = require("bcryptjs");

const users = [];
let nextId = 1;

// Find a user by email (emails are stored in lowercase).
function findByEmail(email) {
  return users.find((user) => user.email === email.toLowerCase());
}

// Find a user by id.
function findById(id) {
  return users.find((user) => user.id === id);
}

// Add a new user. The password must ALREADY be hashed before calling this.
function createUser({ name, email, passwordHash, role }) {
  const user = {
    id: nextId++,
    name,
    email: email.toLowerCase(),
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  return user;
}

// Return a copy of the user WITHOUT the password hash, safe to send to clients.
function toPublicUser(user) {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

// Create the admin and kitchen accounts from the .env file when the server starts.
function seedStaffUsers() {
  const staff = [
    {
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    },
    {
      name: process.env.KITCHEN_NAME,
      email: process.env.KITCHEN_EMAIL,
      password: process.env.KITCHEN_PASSWORD,
      role: "kitchen",
    },
  ];

  for (const member of staff) {
    if (!member.email || !member.password) {
      console.warn(
        `Skipping ${member.role} seed: email or password missing in .env`,
      );
      continue;
    }
    createUser({
      name: member.name || member.role,
      email: member.email,
      passwordHash: bcrypt.hashSync(member.password, 10),
      role: member.role,
    });
    console.log(`Seeded ${member.role} account: ${member.email}`);
  }
}

module.exports = {
  users,
  findByEmail,
  findById,
  createUser,
  toPublicUser,
  seedStaffUsers,
};
