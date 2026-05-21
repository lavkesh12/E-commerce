import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import useStore from "../store/useStore";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const addToCart = useStore(state => state.addToCart);

  return (
    <motion.div 
      className="product-card glass-panel"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="product-image-container">
        <img src={product.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop"} alt={product.name} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className="btn btn-primary add-to-cart" onClick={() => addToCart(product)}>
            <ShoppingCart size={18} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
