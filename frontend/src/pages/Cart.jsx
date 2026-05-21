import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import useStore from "../store/useStore";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useStore();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="container cart-container">
      <h1 className="cart-title">Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="empty-cart glass-panel">
          <p>Your cart is empty.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: "1rem" }}>Go Shopping</Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item._id} className="cart-item glass-panel">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">${item.price.toFixed(2)} x {item.qty}</p>
                </div>
                <div className="cart-item-actions">
                  <span className="item-total">${(item.price * item.qty).toFixed(2)}</span>
                  <button className="remove-btn" onClick={() => removeFromCart(item._id)}>
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary glass-panel">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({cart.reduce((a, c) => a + c.qty, 0)} items)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary checkout-btn">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
