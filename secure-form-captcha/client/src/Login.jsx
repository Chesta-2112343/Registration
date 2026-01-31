import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import image from "./assets/image.jpeg";


function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const Submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/login", form);
      if (!res.data.success) {
        alert(res.data.message);
        return;
      }

      alert("Login successful");
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/Users");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    
    <div className="container-fluid min-vh-100 d-flex flex-column p-0">

 <style>{`
        .dark-input::placeholder {
          color: #9fb3c8;
          opacity: 1;
        }
      `}</style>

      <div className="row flex-grow-1 m-0">

        <div
          className="col-md-6 d-none d-md-flex justify-content-center align-items-center"
          style={{ background: "#060e14" }}
        >
          <img
            src={image}
            alt="Instagram preview"
            style={{ maxWidth: "85%", maxHeight: "85%", objectFit: "contain" }}
          />
        </div>

      
        <div className="col-md-6 d-flex justify-content-center align-items-center"style={{ backgroundColor: "#0f1c24" }}> 
          <div style={{ width: "360px", color: "#ffffff" }}>
            <h5 className="mb-4 fw-semibold">Log in to Instagram</h5>
            <form onSubmit={Submit}>
              
              <input type="email" name="email" className="form-control dark-input mb-3" placeholder="Enter Email" value={form.email} onChange={handleChange} required pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$" title="Enter a valid email like abc@gmail.com"
               style={{
                  backgroundColor: "#0f1c24",
                   color: "#ffffff",
                   border: "1px solid #3a3a3a"
                 }}
               />


             <input type="password" name="password" className="form-control dark-input mb-3" placeholder="Enter Password" value={form.password} onChange={handleChange} required title="Password must be at least 8 characters"
               style={{
                  backgroundColor: "#0f1c24",
                  color: "#ffffff",
                  border: "1px solid #3a3a3a"
                }}
              />


              <button type="submit" className="btn w-100 mb-3" style={loginBtn}>Log in</button>
            </form>

            <div className="text-center mb-4">
              <a href="#" style={linkStyle}>
                Forgotten password?
              </a>
            </div>

          
          </div>
        </div>
      </div>

      <footer
        className="text-center py-4"
        style={{ backgroundColor: "#000000", color: "#9fb3c8", fontSize: "12px" }}
      >
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-2">
          <span>Meta</span>
          <span>About</span>
          <span>Blog</span>
          <span>Jobs</span>
          <span>Help</span>
          <span>API</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Locations</span>
          <span>Instagram Lite</span>
          <span>Threads</span>
          <span>Meta Verified</span>
        </div>
        <div>English (UK) © 2026 Instagram from Meta</div>
      </footer>
    </div>
  );
}

/* STYLES */
const loginBtn = {
  backgroundColor: "#1877f2",
  color: "#ffffff",
  borderRadius: "999px",
  padding: "12px",
  fontWeight: "600",
};

const linkStyle = {
  color: "#9fb3c8",
  textDecoration: "none",
};

export default Login;
