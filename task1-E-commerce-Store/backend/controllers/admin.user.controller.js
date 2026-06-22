const supabase = require("../config/supabase");

// GET /api/admin/users
const getAdminUsers = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, role, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      users: data,
    });
  } catch (error) {
    console.log("Admin get users error:", error);

    res.status(500).json({
      message: "Server error while getting users",
    });
  }
};

// GET /api/admin/users/:id
const getAdminUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("users")
      .select(`
        id,
        name,
        email,
        role,
        created_at,
        orders (
          id,
          total_price,
          status,
          created_at
        )
      `)
      .eq("id", id)
      .single();

    if (error || !data) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user: data,
    });
  } catch (error) {
    console.log("Admin get user by id error:", error);

    res.status(500).json({
      message: "Server error while getting user",
    });
  }
};

module.exports = {
  getAdminUsers,
  getAdminUserById,
};