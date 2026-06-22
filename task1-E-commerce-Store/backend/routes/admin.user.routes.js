const express = require("express");

const {
  getAdminUsers,
  getAdminUserById,
} = require("../controllers/admin.user.controller");

const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, getAdminUsers);
router.get("/:id", authMiddleware, adminMiddleware, getAdminUserById);

module.exports = router;