const express = require("express");

const {
  getAdminOrders,
  getAdminOrderById,
  updateAdminOrderStatus,
} = require("../controllers/admin.order.controller");

const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, getAdminOrders);
router.get("/:id", authMiddleware, adminMiddleware, getAdminOrderById);
router.put("/:id/status", authMiddleware, adminMiddleware, updateAdminOrderStatus);

module.exports = router;