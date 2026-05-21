import { Link } from "react-router-dom";
import { ShoppingCart, User, LogOut } from "lucide-react";
import useStore from "../store/useStore";
import "./Navbar.css";

const Navbar = () => {
  const { user, cart, setUser } = useStore();

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">E-store</Link>
        <div className="nav-links">
          <Link to="/cart" className="nav-icon">
            <ShoppingCart size={24} />
            {cart.length > 0 && <span className="cart-badge">{cart.reduce((a, c) => a + c.qty, 0)}</span>}
          </Link>
          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.name}</span>
              <button onClick={handleLogout} className="nav-icon"><LogOut size={24} /></button>
            </div>
          ) : (
            <Link to="/login" className="nav-icon"><User size={24} /></Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
