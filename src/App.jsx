
import { motion } from "framer-motion";

import {
  ShoppingBag,
  Search,
  Heart,
  ArrowRight,
  Sparkles,
  Menu
} from "lucide-react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";

import "./index.css";
import "./App.css";

import ProductList from "./pages/ProductCards.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Checkout from "./pages/Checkout.jsx";

import { useCart } from "./context/CartContext.jsx";
import { useWishlist } from "./context/WishlistContext.jsx";

// NAVBAR
function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const navigate = useNavigate();

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        NF<span>LUXE.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#collections">Collections</a>
        <a href="/#about">About</a>
      </div>

      <div className="nav-icons">

        <button
          type="button"
          aria-label="Search"
          onClick={() => navigate("/")}
        >
          <Search />
        </button>

        <button
          type="button"
          className="wishlist-nav-button"
          aria-label="Wishlist"
          onClick={() => navigate("/wishlist")}
        >
          <Heart />

          {wishlistCount > 0 && (
            <span className="wishlist-badge">
              {wishlistCount}
            </span>
          )}
        </button>

        <button
          type="button"
          className="cart-nav-button"
          aria-label="Shopping Cart"
          onClick={() => navigate("/cart")}
        >
          <ShoppingBag />

          {cartCount > 0 && (
            <span className="cart-badge">
              {cartCount}
            </span>
          )}
        </button>

        <Menu className="mobile-menu" />

      </div>
    </nav>
  );
}

// HOME PAGE
function HomePage() {
  return (
    <div className="app">

      <Navbar />

      {/* HERO SECTION */}

      <section className="hero">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <span className="eyebrow">
            <Sparkles size={16} />
            NEW COLLECTION 2026
          </span>

          <h1>
            Elegance is
            <br />
            <span>Always</span> in Style.
          </h1>

          <p>
            Discover beautiful products that make
            your everyday moments special.
            Shop your favorites with NF Luxe.
          </p>

          <a href="#collections" className="shop-btn">
            Explore Collection
            <ArrowRight size={18} />
          </a>

          <div className="hero-stats">

            <div>
              <h3>100+</h3>
              <small>Products</small>
            </div>

            <div>
              <h3>Premium</h3>
              <small>Collections</small>
            </div>

          </div>

        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >

          <img
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900"
            alt="Elegant aesthetic collection"
          />

          <div className="floating-card">
            <Sparkles size={20} />

            <div>
              <strong>New Arrivals</strong>
              <small>Made for your style</small>
            </div>
          </div>

        </motion.div>

      </section>

      {/* COLLECTIONS */}

      <section className="collections" id="collections">

        <span className="eyebrow">
          DISCOVER MORE
        </span>

        <h2>Our Collections</h2>

        <p>
          Find something beautiful for every moment.
        </p>

        <div className="collection-grid">

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
              alt="Fashion collection"
            />
            <h3>Fashion</h3>
          </div>

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
              alt="Beauty collection"
            />
            <h3>Beauty</h3>
          </div>

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"
              alt="Lifestyle collection"
            />
            <h3>Lifestyle</h3>
          </div>

        </div>

      </section>

      {/* PRODUCTS */}

      <ProductList />

      {/* FOOTER */}

      <footer id="about">
        <h2>NF LUXE.</h2>
        <p>Elegance in every little detail.</p>
        <small>© 2026 NF Luxe Store</small>
      </footer>

    </div>
  );
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<HomePage />}
        />

        {/* PRODUCT DETAILS */}

        <Route
          path="/product/:id"
          element={
            <>
              <Navbar />
              <ProductDetails />
            </>
          }
        />

        {/* CART */}

        <Route
          path="/cart"
          element={
            <>
              <Navbar />
              <Cart />
            </>
          }
        />

        {/* WISHLIST */}

        <Route
          path="/wishlist"
          element={
            <>
              <Navbar />
              <Wishlist />
            </>
          }
        />

        {/* CHECKOUT */}

        <Route
          path="/checkout"
          element={
            <>
              <Navbar />
              <Checkout />
            </>
          }
        />

        {/* PAGE NOT FOUND */}

        <Route
          path="*"
          element={
            <div className="checkout-empty">
              <h2>404 - Page Not Found</h2>
              <Link to="/" className="shop-btn">
                Back to Home
              </Link>
            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
