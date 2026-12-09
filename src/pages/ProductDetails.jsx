
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Heart,
  Sparkles
} from "lucide-react";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart, cartCount } = useCart();

  const {
    isInWishlist,
    toggleWishlist
  } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        setProduct(data);

        const images = [
          ...new Set([
            ...(data.images || []),
            data.thumbnail
          ].filter(Boolean))
        ];

        setSelectedImage(images[0] || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  if (loading) {
    return (
      <h2 className="loading">
        Preparing your luxury experience...
      </h2>
    );
  }

  if (error || !product) {
    return (
      <h2 className="error">
        {error || "Product not found"}
      </h2>
    );
  }

  const galleryImages = [
    ...new Set([
      ...(product.images || []),
      product.thumbnail
    ].filter(Boolean))
  ];

  const saved = isInWishlist(product.id);

  return (
    <section className="details-page">
      <div className="details-top">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Back to Store
        </Link>

        <span className="details-brand">NF LUXE</span>

        <span className="details-top-label">
          <Sparkles size={13} />
          THE LUXURY EDIT
        </span>
      </div>

      <div className="details-container">
        <div className="gallery-section">
          <div className="main-image">
            <span className="image-label">
              EXCLUSIVE COLLECTION
            </span>

            <img
              key={selectedImage}
              src={selectedImage}
              alt={product.title}
              className="active-product-image"
            />

            <span className="image-caption">
              A little luxury, every day.
            </span>
          </div>

          <div className="thumbnail-gallery">
            {galleryImages.map((image, index) => (
              <button
                key={`${image}-${index}`}
                className={`thumbnail ${
                  selectedImage === image
                    ? "active-thumbnail"
                    : ""
                }`}
                onClick={() => setSelectedImage(image)}
                type="button"
                aria-label={`View product image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`${product.title} view ${index + 1}`}
                />
              </button>
            ))}
          </div>

          <p className="gallery-caption">
            EXPLORE EVERY DETAIL
          </p>
        </div>

        <div className="details-info">
          <span className="category">
            {product.category}
          </span>

          <p className="details-kicker">
            THE NF LUXE EDIT
          </p>

          <h1>{product.title}</h1>

          <div className="rating">
            <Star
              size={17}
              fill="#c6a15b"
              color="#c6a15b"
            />

            <span>{product.rating} / 5</span>

            <span className="rating-note">
              Customer rating
            </span>
          </div>

          <div className="details-divider"></div>

          <div className="price-row">
            <h2>${product.price}</h2>

            {product.discountPercentage > 0 && (
              <span className="discount-tag">
                {Math.round(product.discountPercentage)}% OFF
              </span>
            )}
          </div>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-meta">
            <p>
              <strong>Brand</strong>
              <span>
                {product.brand || "Not specified"}
              </span>
            </p>

            <p>
              <strong>Availability</strong>
              <span>{product.availabilityStatus}</span>
            </p>
          </div>

          <div className="details-actions">
            <button
              className="add-button"
              type="button"
              onClick={() => addToCart(product)}
            >
              <ShoppingBag size={18} />
              ADD TO CART
            </button>

            <button
              className={`wishlist-button ${
                saved ? "wishlist-active" : ""
              }`}
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                saved ? "Remove from wishlist" : "Add to wishlist"
              }
              aria-pressed={saved}
            >
              <Heart
                size={20}
                fill={saved ? "currentColor" : "none"}
              />
            </button>
          </div>

          <p className="details-note">
            <ShoppingBag size={15} />
            Items in your cart: {cartCount}
          </p>

          <p className="details-note">
            <Heart size={15} />
            {saved
              ? "Saved in your wishlist"
              : "Add this product to your wishlist"}
          </p>

          <p className="details-note">
            ✧ Thoughtfully selected for your lifestyle
          </p>
        </div>
      </div>

      <div className="details-bottom">
        <span>NF LUXE</span>
        <span>ELEGANCE IN EVERY DETAIL</span>
        <span>MADE FOR YOUR MOMENTS</span>
      </div>
    </section>
  );
}

export default ProductDetails;
