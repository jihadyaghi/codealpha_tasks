const supabase = require("../config/supabase");

// GET /api/admin/products
const getAdminProducts = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      products: data,
    });
  } catch (error) {
    console.log("Admin get products error:", error);

    res.status(500).json({
      message: "Server error while getting products",
    });
  }
};

// POST /api/admin/products
const createAdminProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      image_url,
      category,
      size,
      color,
      stock,
    } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Product name and price are required",
      });
    }

    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          name,
          description,
          price: Number(price),
          image_url,
          category,
          size,
          color,
          stock: Number(stock) || 0,
        },
      ])
      .select()
      .single();

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: data,
    });
  } catch (error) {
    console.log("Admin create product error:", error);

    res.status(500).json({
      message: "Server error while creating product",
    });
  }
};

// PUT /api/admin/products/:id
const updateAdminProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      price,
      image_url,
      category,
      size,
      color,
      stock,
    } = req.body;

    const { data, error } = await supabase
      .from("products")
      .update({
        name,
        description,
        price: Number(price),
        image_url,
        category,
        size,
        color,
        stock: Number(stock),
      })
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
      message: "Product updated successfully",
      product: data,
    });
  } catch (error) {
    console.log("Admin update product error:", error);

    res.status(500).json({
      message: "Server error while updating product",
    });
  }
};

// DELETE /api/admin/products/:id
const deleteAdminProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log("Admin delete product error:", error);

    res.status(500).json({
      message: "Server error while deleting product",
    });
  }
};

module.exports = {
  getAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
};