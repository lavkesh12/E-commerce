import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "./Home.css";
import { Search } from "lucide-react";

const mockProducts = [
  { _id: "1", name: "Sony WH-1000XM5 Headphones", category: "Electronics", price: 398.00, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop" },
  { _id: "2", name: "Keychron K2 Mechanical Keyboard", category: "Accessories", price: 99.99, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop" },
  { _id: "3", name: "Herman Miller Aeron Chair", category: "Furniture", price: 1250.00, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop" },
  { _id: "4", name: "Apple Watch Ultra 2", category: "Wearables", price: 799.00, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop" },
  { _id: "5", name: "Nintendo Switch OLED", category: "Gaming", price: 349.99, image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=800&auto=format&fit=crop" },
  { _id: "6", name: "Logitech MX Master 3S", category: "Accessories", price: 99.99, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800&auto=format&fit=crop" },
  { _id: "7", name: "DJI Mini 4 Pro Drone", category: "Electronics", price: 759.00, image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=800&auto=format&fit=crop" },
  { _id: "8", name: "Bose SoundLink Flex", category: "Audio", price: 149.00, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop" }
];

const Home = () => {
  const [products, setProducts] = useState(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // In a real app, fetch from backend:
    // axios.get("http://localhost:5000/api/products").then(res => setProducts(res.data));
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container home-container">
      <div className="hero-section">
        <h1 className="hero-title">Discover Premium Products</h1>
        <p className="hero-subtitle">Elevate your lifestyle with our curated collection.</p>
        <div className="search-bar glass-panel">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search for products..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
