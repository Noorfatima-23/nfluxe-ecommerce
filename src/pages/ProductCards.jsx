
import { useEffect, useState } from "react";
import {
  Star,
  ShoppingBag,
  Search,
  Heart
} from "lucide-react";
import useDebounce from "../hooks/useDebounce";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const debouncedSearch = useDebounce(search, 500);

  const { addToCart } = useCart();

  const {
    isInWishlist,
    toggleWishlist
  } = useWishlist();

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products?limit=100"
        );

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="products-section" id="products">
      <div className="products-heading">
        <span className="eyebrow">OUR COLLECTION</span>
        <h2>Explore Products</h2>
        <p>Discover something beautiful.</p>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search your favorite products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "all"
                ? "All Categories"
                : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="loading">
          Loading beautiful products...
        </div>
      )}

      {error && (
        <div className="error">{error}</div>
      )}

      {!loading && !error && (
        <>
          <p className="result-count">
            Showing {filteredProducts.length} products
          </p>

          <div className="product-grid">
            {filteredProducts.map((product) => {
              const saved = isInWishlist(product.id);

              return (
                <div className="product-card" key={product.id}>
                  <div className="product-image">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                    />

                    <button
                      type="button"
                      className={`card-wishlist-button ${
                        saved ? "wishlist-active" : ""
                      }`}
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        saved
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      aria-pressed={saved}
                    >
                      <Heart
                        size={19}
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <div className="product-info">
                    <span className="category">
                      {product.category}
                    </span>

                    <Link
                      to={`/product/${product.id}`}
                      className="product-title"
                    >
                      {product.title}
                    </Link>

                    <div className="rating">
                      <Star
                        size={15}
                        fill="#d5a34b"
                        color="#d5a34b"
                      />
                      {product.rating}
                    </div>

                    <div className="product-bottom">
                      <strong>${product.price}</strong>

                      <button
                        className="add-button"
                        type="button"
                        aria-label={`Add ${product.title} to cart`}
                        onClick={() => addToCart(product)}
                      >
                        <ShoppingBag size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <h3>No products found!</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ProductList;
