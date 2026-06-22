import {useEffect, useMemo, useState} from "react";
import {FaSearch, FaSlidersH, FaTimes} from "react-icons/fa";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import "../styles/Shop.css";
function Shop(){
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("newest");
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const getProducts = async ()=>{
        try {
            setLoading(true);
            setErrorMessage("");
            const res = await api.get("/api/products");
            setProducts(res.data.products || []);
        }
        catch (error) {
            console.log("Error getting products:", error);
            setErrorMessage("Failed to load products. Please try again later.");
        }
        finally {
            setLoading(false)
        }
    };
    useEffect(()=>{
        getProducts();
    }, []);
    const categories = useMemo(()=>{
        const uniqueCategories = products.map((product)=>product.category).filter(Boolean);
        return ["All", ...new Set(uniqueCategories)];
    }, [products]);
    const filteredProducts = useMemo(()=>{
        let result = [...products];
        if (search.trim()){
            result = result.filter((product)=>product.name.toLowerCase().includes(search.toLowerCase()));
        }
        if (category !== "All"){
            result = result.filter((product)=>product.category === category);
        }
        if (sort === "price-low"){
            result.sort((a,b)=>Number(a.price) - Number(b.price));
        }
        if (sort === "price-high"){
            result.sort((a,b)=>Number(b.price) - Number(a.price));
        }
        if (sort === "name"){
            result.sort((a,b)=>a.name.localeCompare(b.name));
        }
        return result;
    }, [products, search, category, sort]);
    const clearFilters = ()=>{
        setSearch("");
        setCategory("All");
        setSort("newest");
    };
    return (
        <div className="shop-page">
            <section className="shop-hero">
                <div className="shop-hero-circle shop-hero-circle-one"></div>
                <div className="shop-hero-circle shop-hero-circle-two"></div>
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                    <span className="shop-badge">Closetly Collection</span>
                    <h1>Shop your next favorite outfit.</h1>
                    <p>Browse modern clothing pieces, filter by category, and discover clean styles made for your everyday closet.</p>
                </div>
            </section>
            <section className="shop-content">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="shop-toolbar">
                        <div className="shop-search">
                            <FaSearch/>
                            <input type="text" placeholder="Search products..." value={search} onChange={(e)=> setSearch(e.target)} />
                        </div>
                        <div className="shop-filters">
                            <div className="filter-box">
                                <FaSlidersH/>
                                <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                                    {categories.map((item)=>(
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="filter-box">
                                <select value={sort} onChange={(e)=>setSort(e.target.value)}>
                                    <option value="newest">Newest</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </div>
                            {(search || category !== "All" || sort != "newest") && (
                                <button className="clear-filter-btn" onClick={clearFilters}>
                                    <FaTimes/>
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                    <div className="shop-info">
                        <p>Showing <strong>{filteredProducts.length}</strong> of{""} <strong>{products.length}</strong> products</p>
                    </div>
                    {loading && (
                        <div className="shop-message">Loading Closetly products...</div>
                    )}
                    {errorMessage && !loading && (
                        <div className="shop-error">{errorMessage}</div>
                    )}
                    {!loading && !errorMessage && filteredProducts.length === 0 && (
                        <div className="shop-empty">
                            <h3>No products found</h3>
                            <p>Try changing the search text or selected category.</p>
                            <button onClick={clearFilters}>Clear Filters</button>
                        </div>
                    )}
                    {!loading && !errorMessage && filteredProducts.length > 0 && (
                        <div className="shop-grid">
                            {filteredProducts.map((product)=>(
                                <ProductCard key={product.id} product={product}/>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
export default Shop;