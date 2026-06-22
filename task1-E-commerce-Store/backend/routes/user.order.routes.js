const express = require("express");
const {
  createOrder,
  getMyOrders,
  getMyOrderById,
} = require("../controllers/user.order.controller");
const authMiddleware = require("../middleware/auth.middleware");
const router = express.Router();
router.post("/", authMiddleware, createOrder);
router.get("/my-orders", authMiddleware, getMyOrders);
router.get("/:id", authMiddleware, getMyOrderById);
module.exports = router;