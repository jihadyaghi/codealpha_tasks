const supabase = require("../config/supabase");

const adminMiddleware = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    // Always check the latest role from the database.
    // This fixes the common issue where the user was changed to admin in Supabase
    // but the old JWT token still contains role: "user".
    const { data: user, error } = await supabase
      .from("users")
      .select("id, role")
      .eq("id", req.user.id)
      .single();

    if (error || !user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied. Admin only.",
      });
    }

    req.user.role = user.role;
    next();
  } catch (error) {
    console.log("Admin middleware error:", error);

    return res.status(500).json({
      message: "Server error while checking admin access",
    });
  }
};

module.exports = adminMiddleware;
