const supabase = require('../config/supabase');
const getProducts = async (req, res) => {
    try{
        const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (error) {
        return res.status(400).json({
            message: error.message
        });
    }
    res.status(200).json({
        success: true,
        count: data.length,
        products: data
    });
    }
    catch (error) {
    console.log("Server error:", error);

    res.status(500).json({
        message: error.message,
        cause: error.cause?.message || null
    });
}
};
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
        if (error || !data) {
            return res.status(404).json({
                message: "Product not found",
            });
        }
        res.status(200).json({
            success: true,
            product: data
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server error while getting product"
        });
    }
};
module.exports = {
    getProducts,
    getProductById
};