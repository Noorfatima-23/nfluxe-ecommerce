
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowLeft,
  Sparkles
} from "lucide-react";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist
  } = useWishlist();

  const { addToCart } = useCart();

  return (
    <section className="wishlist-page">

      <div className="wishlist-heading">
        <span className="eyebrow">
          <Sparkles size={15} /> YOUR FAVORITES
        </span>

        <h1>My Wishlist</h1>

        <p>Your beautiful finds, all in one place.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <Heart size={55} />

          <h2>Your wishlist is waiting</h2>

          <p>
            Save your favorite products here and find them anytime.
          </p>

          <Link to="/" className="shop-btn">
            Explore Products
          </Link>
        </div>
      ) : (
        <>
          <div className="wishlist-top">
            <span>{wishlist.length} Saved Products</span>

            <Link to="/" className="back-link">
              <ArrowLeft size={17} />
              Continue Shopping
            </Link>
          </div>

          <div className="wishlist-grid">
            {wishlist.map((product) => (
              <div className="wishlist-card" key={product.id}>

                <Link to={`/product/${product.id}`}>
                  <div className="wishlist-image">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                    />
                  </div>
                </Link>

                <div className="wishlist-info">

                  <span className="category">
                    {product.category}
                  </span>

                  <Link
                    to={`/product/${product.id}`}
                    className="product-title"
                  >
                    {product.title}
                  </Link>

                  <strong>${product.price}</strong>

                  <div className="wishlist-actions">

                    <button
                      className="add-button"
                      type="button"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingBag size={17} />
                      Add to Cart
                    </button>

                    <button
                      className="remove-wishlist"
                      type="button"
                      aria-label="Remove from wishlist"
                      onClick={() => removeFromWishlist(product.id)}
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

    </section>
  );
}

export default Wishlist;
