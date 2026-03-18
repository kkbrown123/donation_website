import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import   "./Login.css";
import Form from "./Form";

function Card() {
  return (
    <>
      <div className="auth-container">
        <div className="auth-box"> 
            <h2>Welcome Back</h2>
            <Form />
            <p style={{ marginTop: "1rem" }}>
              Don’t have an account? <Link to="/register" className="link">Register</Link>
            </p>
        </div>
      </div>
    </>
  );
}

export default Card;
