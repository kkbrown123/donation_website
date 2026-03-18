import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Register.css";
import Form from "./FormRegister";

function CardRegister() {
  return (
    <>
      <div className="auth-container_register">
        <div className="auth-box_register"> 
            <h2>Welcome Back</h2>
            <Form />
            <p style={{ marginTop: "1rem" }}>
              Already have an account? <Link to="/" className="link_register">Login</Link>
            </p>
        </div>
      </div>
    </>
  );
}

export default CardRegister;
