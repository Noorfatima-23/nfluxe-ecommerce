
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Sparkles
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    cartTotal
  } = useCart();

  return (
    <section className="cart-page">

      {/* HEADER */}
      <div className="cart-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        <h1>NF LUXE</h1>

        <span>YOUR SHOPPING BAG</span>
      </div>

      <div className="cart-container">

        <div className="cart-title">
          <div>
            <p className="cart-kicker">
              <Sparkles size={14} /> THE LUXURY EDIT
            </p>

            <h2>Shopping Bag</h2>

            <p>
              {cart.length} different products in your bag
            </p>
          </div>

          {cart.length > 0 && (
            <button
              className="clear-cart"
              onClick={clearCart}
              type="button"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (

          <div className="empty-cart">
            <ShoppingBag size={55} />

            <h2>Your bag is waiting</h2>

            <p>
              Discover something beautiful from NF LUXE.
            </p>

            <Link to="/" className="continue-button">
              EXPLORE COLLECTION
            </Link>
          </div>

        ) : (

          <div className="cart-layout">

            {/* CART PRODUCTS */}
            <div className="cart-products">

              {cart.map((item) => (

                <div className="cart-item" key={item.id}>

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="cart-product-image"
                  />

                  <div className="cart-product-info">

                    <span className="cart-category">
                      {item.category}
                    </span>

                    <h3>{item.title}</h3>

                    <p className="cart-price">
                      ${item.price}
                    </p>

                    <div className="quantity-control">

                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.id)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={15} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                    <p className="item-subtotal">
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>

                  </div>

                  <button
                    className="remove-item"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.title}`}
                  >
                    <Trash2 size={19} />
                  </button>

                </div>

              ))}

            </div>

            {/* ORDER SUMMARY */}
            <div className="cart-summary">

              <p className="summary-kicker">
                NF LUXE
              </p>

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Total Items</span>
                <span>
                  {cart.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>Calculated later</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>Total</span>
                <strong>${cartTotal.toFixed(2)}</strong>
              </div>

             <Link to="/checkout" className="checkout-button">
  PROCEED TO CHECKOUT
</Link>

              <p className="summary-note">
                ✧ Thank you for choosing NF LUXE
              </p>

            </div>

          </div>

        )}

      </div>

      <footer className="cart-footer">
        ELEGANCE IN EVERY DETAIL · NF LUXE
      </footer>

    </section>
  );
}

export default Cart;
