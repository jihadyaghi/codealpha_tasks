import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import api from "../api/axios";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image_url: "",
  category: "",
  size: "",
  color: "",
  stock: "",
};

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const getProducts = async () => {
    try {
      const res = await api.get("/api/admin/products", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProducts(res.data.products || []);
    } catch (error) {
      console.log("Get admin products error:", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setMessage("");

      if (editingId) {
        await api.put(`/api/admin/products/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setMessage("Product updated successfully");
      } else {
        await api.post("/api/admin/products", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setMessage("Product created successfully");
      }

      resetForm();
      getProducts();
    } catch (error) {
      console.log("Save product error:", error);
      setMessage(error.response?.data?.message || "Product save failed");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      image_url: product.image_url || "",
      category: product.category || "",
      size: product.size || "",
      color: product.color || "",
      stock: product.stock || "",
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/api/admin/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      getProducts();
    } catch (error) {
      console.log("Delete product error:", error);
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <h2>Manage Products</h2>
        <p>Create, update, and delete Closetly products.</p>
      </div>

      <div className="admin-content-grid">
        <form className="admin-form-card" onSubmit={handleSubmit}>
          <h3>
            <FaPlus />
            {editingId ? "Update Product" : "Add Product"}
          </h3>

          {message && <div className="admin-message">{message}</div>}

          <input
            name="name"
            placeholder="Product name"
            value={formData.name}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <input
            name="price"
            placeholder="Price"
            type="number"
            value={formData.price}
            onChange={handleChange}
          />

          <input
            name="image_url"
            placeholder="Image URL"
            value={formData.image_url}
            onChange={handleChange}
          />

          <input
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
          />

          <div className="admin-form-row">
            <input
              name="size"
              placeholder="Size"
              value={formData.size}
              onChange={handleChange}
            />

            <input
              name="color"
              placeholder="Color"
              value={formData.color}
              onChange={handleChange}
            />

            <input
              name="stock"
              placeholder="Stock"
              type="number"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>

          <button type="submit">
            {editingId ? "Update Product" : "Create Product"}
          </button>

          {editingId && (
            <button type="button" className="admin-cancel-btn" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </form>

        <div className="admin-table-card">
          <h3>Products List</h3>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="admin-product-cell">
                        <img src={product.image_url} alt={product.name} />
                        <span>{product.name}</span>
                      </div>
                    </td>

                    <td>${Number(product.price).toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>{product.category}</td>

                    <td>
                      <div className="admin-actions">
                        <button onClick={() => handleEdit(product)}>
                          <FaEdit />
                        </button>

                        <button
                          className="danger"
                          onClick={() => handleDelete(product.id)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td colSpan="5">No products found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;