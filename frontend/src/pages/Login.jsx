import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import useStore from "../store/useStore";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const setUser = useStore(state => state.setUser);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
      const payload = isRegister ? { name, email, password } : { email, password };
      // In a real app with backend running:
      // const { data } = await axios.post(`http://localhost:5000${endpoint}`, payload);
      
      // Mocking login/register
      const data = { _id: "1", name: isRegister ? name : "Test User", email, role: "user", token: "mock-token" };
      setUser(data);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Authentication failed");
    }
  };

  return (
    <div className="container login-container">
      <div className="login-box glass-panel">
        <h2 className="login-title">{isRegister ? "Create an Account" : "Welcome Back"}</h2>
        <form onSubmit={handleSubmit} className="login-form">
          {isRegister && (
            <div className="form-group">
              <label>Name</label>
              <input type="text" className="input-field" value={name} onChange={e => setName(e.target.value)} required />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" className="input-field" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="input-field" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary login-btn">
            {isRegister ? "Sign Up" : "Log In"}
          </button>
        </form>
        <p className="login-toggle">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <span onClick={() => setIsRegister(!isRegister)}>{isRegister ? "Log In" : "Sign Up"}</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
