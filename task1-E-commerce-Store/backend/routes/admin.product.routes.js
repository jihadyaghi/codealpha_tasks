const express = require("express");

const {
  getAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
} = require("../controllers/admin.product.controller");

const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, getAdminProducts);
router.post("/", authMiddleware, adminMiddleware, createAdminProduct);
router.put("/:id", authMiddleware, adminMiddleware, updateAdminProduct);
router.delete("/:id", authMiddleware, adminMiddleware, deleteAdminProduct);

module.exports = router;