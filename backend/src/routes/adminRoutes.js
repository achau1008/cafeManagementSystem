const express = require("express");
const { getDashboard } = require("../controllers/adminController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

// Order matters: first check login, then check role, then run the controller.
router.get("/dashboard", authenticate, authorizeRoles("admin"), getDashboard);

module.exports = router;
