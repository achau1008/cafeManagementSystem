// "Authentication" = proving WHO you are. This runs before protected routes.
const { COOKIE_NAME, verifyToken } = require("../utils/token");
const { findById } = require("../data/users");

function authenticate(req, res, next) {
  const token = req.cookies[COOKIE_NAME];

  if (!token) {
    return res
      .status(401)
      .json({ message: "Not logged in. Please log in first." });
  }

  try {
    const payload = verifyToken(token);

    // Make sure the user still exists (the in-memory list resets on server restart).
    const user = findById(payload.id);
    if (!user) {
      return res
        .status(401)
        .json({ message: "User no longer exists. Please log in again." });
    }

    req.user = user; // later code can now use req.user
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Invalid or expired token. Please log in again." });
  }
}

module.exports = { authenticate };
