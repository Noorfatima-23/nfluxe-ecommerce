
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowLeft,
  CheckCircle,
  Sparkles
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Checkout() {
  const {
    cart,
    cartTotal,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "Sialkot"
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const deliveryFee = cart.length > 0 ? 250 : 0;
  const grandTotal = cartTotal + deliveryFee;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <section className="checkout-success">
        <CheckCircle size={65} />

        <h1>Thank You!</h1>

        <p>
          Your demo order has been placed successfully.
        </p>

        <p className="success-note">
          This is a demonstration only. No real payment or delivery
          has been arranged.
        </p>

        <Link to="/" className="shop-btn">
          Continue Shopping
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-empty">
        <ShoppingBag size={55} />

        <h2>Your cart is empty</h2>

        <Link to="/" className="shop-btn">
          Explore Products
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">

      <div className="checkout-heading">
        <span className="eyebrow">
          <Sparkles size={15} /> NF LUXE
        </span>

        <h1>Checkout</h1>

        <p>Complete your order details.</p>
      </div>

      <div className="checkout-layout">

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >
          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter your complete address"
            rows="4"
            required
          />

          <label>City</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Enter your city"
            required
          />

          <button type="submit" className="place-order-button">
            Place Demo Order
          </button>

          <Link to="/cart" className="back-link">
            <ArrowLeft size={16} />
            Back to Cart
          </Link>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <div>
                <strong>{item.title}</strong>
                <p>Quantity: {item.quantity}</p>
                <span>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
          ))}

          <div className="summary-line">
            <span>Subtotal</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <div className="summary-line">
            <span>Delivery</span>
            <strong>${deliveryFee.toFixed(2)}</strong>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>${grandTotal.toFixed(2)}</strong>
          </div>

          <p className="demo-payment-note">
            Demo checkout only. No real payment is collected.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Checkout;
