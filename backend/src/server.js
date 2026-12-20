// Load variables from the .env file into process.env. Must be the first thing we do.
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const kitchenRoutes = require("./routes/kitchenRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { seedStaffUsers } = require("./data/users");

// Refuse to start without a proper secret; a missing secret would be a security hole.
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
  console.error(
    "JWT_SECRET is missing or too short. Copy .env.example to .env and set it.",
  );
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 4000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

// CORS: allow ONLY our frontend, and allow it to send cookies (credentials: true).
// Requests without an Origin header (Postman, curl) are allowed through.
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === FRONTEND_URL) return callback(null, true);
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);

app.use(express.json()); // lets us read JSON from req.body
app.use(cookieParser()); // lets us read cookies from req.cookies

// Simple check that the server is running.
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/kitchen", kitchenRoutes);

// These two MUST come last.
app.use(notFound);
app.use(errorHandler);

seedStaffUsers();

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
