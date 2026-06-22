const express = require("express");
const cors = require("cors");
require("dotenv").config();
const userProductsRoutes = require("./routes/user.product.routes");
const userOrderRoutes = require("./routes/user.order.routes");
const authRoutes = require("./routes/auth.routes");
const adminProductRoutes = require("./routes/admin.product.routes");
const adminOrderRoutes = require("./routes/admin.order.routes");
const adminUserRoutes = require("./routes/admin.user.routes");
const app = express();
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the E-commerce Store API" });
});
app.use("/api/products", userProductsRoutes);
app.use("/api/orders", userOrderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin/products", adminProductRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/admin/users", adminUserRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});