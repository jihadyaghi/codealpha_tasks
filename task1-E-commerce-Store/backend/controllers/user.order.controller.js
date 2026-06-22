const supabase = require("../config/supabase");
// POST /api/orders
const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items } = req.body;
    const paymentMethod = "cash_on_delivery";
    const paymentStatus = "pending";
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Order items are required",
      });
    }
    const productIds = items.map((item) => item.product_id);
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("*")
      .in("id", productIds);
    if (productsError) {
      return res.status(400).json({
        message: productsError.message,
      });
    }
    if (!products || products.length !== productIds.length) {
      return res.status(404).json({
        message: "One or more products were not found",
      });
    }
    let totalPrice = 0;
    const orderItems = [];
    for (const item of items) {
      const product = products.find((p) => p.id === item.product_id);
      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }
      const quantity = Number(item.quantity);
      if (!quantity || quantity <= 0) {
        return res.status(400).json({
          message: "Invalid quantity",
        });
      }
      if (product.stock < quantity) {
        return res.status(400).json({
          message: `${product.name} does not have enough stock`,
        });
      }
      totalPrice += Number(product.price) * quantity;
      orderItems.push({
        product_id: product.id,
        quantity,
        price: Number(product.price),
      });
    }
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert([
        {
          user_id: userId,
          total_price: totalPrice,
          status: "pending",
          payment_method: paymentMethod,
          payment_status: paymentStatus,
        },
      ])
      .select()
      .single();
    if (orderError) {
      return res.status(400).json({
        message: orderError.message,
      });
    }
    const orderItemsWithOrderId = orderItems.map((item) => ({
      ...item,
      order_id: order.id,
    }));
    const { data: createdItems, error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItemsWithOrderId)
      .select();

    if (itemsError) {
      return res.status(400).json({
        message: itemsError.message,
      });
    }
    for (const item of orderItems) {
      const product = products.find((p) => p.id === item.product_id);
      await supabase
        .from("products")
        .update({
          stock: product.stock - item.quantity,
        })
        .eq("id", item.product_id);
    }
    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
      items: createdItems,
    });
  } catch (error) {
    console.log("Create order error:", error);
    res.status(500).json({
      message: "Server error while creating order",
    });
  }
};
// GET /api/orders/my-orders
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        order_items (
          *,
          products (
            name,
            image_url,
            category
          )
        )
      `)
      .eq("user_id", userId)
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
    console.log("Get orders error:", error);

    res.status(500).json({
      message: "Server error while getting orders",
    });
  }
};
// GET /api/orders/:id
const getMyOrderById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        order_items (
          *,
          products (
            name,
            image_url,
            category
          )
        )
      `)
      .eq("id", id)
      .eq("user_id", userId)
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
    console.log("Get order by id error:", error);
    res.status(500).json({
      message: "Server error while getting order",
    });
  }
};
module.exports = {
  createOrder,
  getMyOrders,
  getMyOrderById,
};