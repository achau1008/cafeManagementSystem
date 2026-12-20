const bcrypt = require("bcryptjs");
const { findByEmail, createUser, toPublicUser } = require("../data/users");
const {
  COOKIE_NAME,
  generateToken,
  getCookieOptions,
} = require("../utils/token");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A fake hash used when the email is not found, so login takes about the same
// time either way (stops attackers from guessing which emails exist).
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

// POST /api/auth/register
async function register(req, res) {
  const { name, email, password } = req.body || {};

  if (typeof name !== "string" || name.trim().length < 2) {
    return res
      .status(400)
      .json({ message: "Name must be at least 2 characters." });
  }
  if (typeof email !== "string" || !EMAIL_PATTERN.test(email)) {
    return res
      .status(400)
      .json({ message: "Please provide a valid email address." });
  }
  if (
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 72
  ) {
    return res
      .status(400)
      .json({ message: "Password must be between 8 and 72 characters." });
  }
  if (findByEmail(email)) {
    return res
      .status(409)
      .json({ message: "This email is already registered." });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // The role is ALWAYS "customer". We never read "role" from req.body,
  // so nobody can register themselves as admin or kitchen.
  const user = createUser({
    name: name.trim(),
    email,
    passwordHash,
    role: "customer",
  });

  res
    .status(201)
    .json({ message: "Registration successful.", user: toPublicUser(user) });
}

// POST /api/auth/login
async function login(req, res) {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  const user = findByEmail(email);
  const passwordMatches = await bcrypt.compare(
    password,
    user ? user.passwordHash : DUMMY_HASH,
  );

  // Same message for "no such email" and "wrong password" on purpose.
  if (!user || !passwordMatches) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const token = generateToken(user);
  res.cookie(COOKIE_NAME, token, getCookieOptions());

  res
    .status(200)
    .json({ message: "Login successful.", user: toPublicUser(user) });
}

// POST /api/auth/logout
function logout(req, res) {
  // To log out we simply remove the cookie. (Options must match the ones used at login.)
  const { maxAge, ...optionsWithoutMaxAge } = getCookieOptions();
  res.clearCookie(COOKIE_NAME, optionsWithoutMaxAge);
  res.status(200).json({ message: "Logged out successfully." });
}

// GET /api/auth/me  (runs after the authenticate middleware)
function me(req, res) {
  res.status(200).json({ user: toPublicUser(req.user) });
}

module.exports = { register, login, logout, me };
