// Small helpers for JWT tokens and the cookie that carries them.
const jwt = require("jsonwebtoken");

const COOKIE_NAME = "token";

// Create a signed token containing the user's id and role.
function generateToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
}

// Check the signature and expiry. Throws an error if the token is bad.
function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

// Settings for the cookie. Login and logout must use the same ones.
function getCookieOptions() {
  const days = Number(process.env.COOKIE_MAX_AGE_DAYS) || 1;
  const isProduction = process.env.NODE_ENV === "production";
  const sameSite = process.env.COOKIE_SAME_SITE || "lax";

  return {
    httpOnly: true, // JavaScript in the browser can NOT read this cookie (protects against XSS)
    secure: isProduction || sameSite === "none", // only sent over HTTPS in production
    sameSite, // controls whether other websites can trigger requests with this cookie
    maxAge: days * 24 * 60 * 60 * 1000, // lifetime in milliseconds
    path: "/",
  };
}

module.exports = { COOKIE_NAME, generateToken, verifyToken, getCookieOptions };
