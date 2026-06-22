const supabase = require("../config/supabase");

// GET /api/admin/orders
const getAdminOrders = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        users (
          id,
          name,
          email
        ),
        order_items (
          *,
          products (
            id,
            name,
            image_url,
            category
          )
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      orders: data,
    });
  } catch (error) {
    console.log("Admin get orders error:", error);

    res.status(500).json({
      message: "Server error while getting orders",
    });
  }
};

// GET /api/admin/orders/:id
const getAdminOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        users (
          id,
          name,
          email
        ),
        order_items (
          *,
          products (
            id,
            name,
            image_url,
            category
          )
        )
      `)
      .eq("id", id)
      .single();

    if (error || !data) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      order: data,
    });
  } catch (error) {
    console.log("Admin get order by id error:", error);

    res.status(500).json({
      message: "Server error while getting order",
    });
  }
};

// PUT /api/admin/orders/:id/status
const updateAdminOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const { data, error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order: data,
    });
  } catch (error) {
    console.log("Admin update order status error:", error);

    res.status(500).json({
      message: "Server error while updating order status",
    });
  }
};

module.exports = {
  getAdminOrders,
  getAdminOrderById,
  updateAdminOrderStatus,
};