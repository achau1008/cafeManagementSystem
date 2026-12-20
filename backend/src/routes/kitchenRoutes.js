const express = require("express");
const { getOrders } = require("../controllers/kitchenController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/orders", authenticate, authorizeRoles("kitchen"), getOrders);

module.exports = router;
