import { Link } from "react-router-dom";
import { FaShoppingBag, FaEye } from "react-icons/fa";
import "../styles/productCard.css";

function ProductCard({ product }) {
  return (
    <div className="product-card group">
      <div className="product-image-wrap">
        <img
          src={product.image_url}
          alt={product.name}
          className="product-image"
        />

        <div className="product-overlay">
          <Link to={`/products/${product.id}`} className="product-action-btn">
            <FaEye />
          </Link>

          <button className="product-action-btn">
            <FaShoppingBag />
          </button>
        </div>

        {product.stock <= 0 && (
          <span className="stock-badge">Out of Stock</span>
        )}
      </div>

      <div className="pt-4">
        <p className="text-sm text-gray-500 mb-1">{product.category}</p>

        <Link to={`/products/${product.id}`}>
          <h3 className="text-lg font-bold text-gray-900 hover:text-gray-600 transition">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between mt-3">
          <p className="text-xl font-extrabold text-black">
            ${Number(product.price).toFixed(2)}
          </p>

          <p className="text-sm text-gray-500">Stock: {product.stock}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;