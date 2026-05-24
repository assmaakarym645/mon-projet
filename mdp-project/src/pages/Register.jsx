import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      login: "",
      email: "",
      password: "",
    });

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:8000/api/register",
        formData
      );

      alert("Compte créé avec succès");

      navigate("/login");

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.message ||
        "Erreur register"
      );
    }
  };

  return (
    <div style={page}>

      <form
        style={card}
        onSubmit={handleSubmit}
      >

        <h1 style={title}>
          Register
        </h1>

        <p style={subtitle}>
          Créez votre compte administrateur
        </p>

        {error && (
          <p style={errorStyle}>
            {error}
          </p>
        )}

        <input
          type="text"
          name="login"
          placeholder="Login"
          value={formData.login}
          onChange={handleChange}
          style={input}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={input}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={input}
        />

        <button
          type="submit"
          style={button}
        >
          Register
        </button>

        <p style={loginText}>
          Déjà un compte ?

          <Link
            to="/login"
            style={link}
          >
            Login
          </Link>
        </p>

      </form>

    </div>
  );
}

const page = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background:
    "linear-gradient(135deg,#0f172a,#1e293b)",
};

const card = {
  width: "350px",
  background: "rgba(255,255,255,0.05)",
  padding: "40px",
  borderRadius: "20px",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.1)",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const title = {
  color: "#fff",
  textAlign: "center",
  margin: 0,
};

const subtitle = {
  color: "#94a3b8",
  textAlign: "center",
  marginTop: "-5px",
  fontSize: "14px",
};

const input = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#0f172a",
  color: "#fff",
  fontSize: "14px",
  outline: "none",
};

const button = {
  padding: "14px",
  border: "none",
  borderRadius: "10px",
  background:
    "linear-gradient(135deg,#2563eb,#1d4ed8)",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "15px",
};

const loginText = {
  color: "#94a3b8",
  textAlign: "center",
  fontSize: "14px",
};

const link = {
  color: "#60a5fa",
  marginLeft: "6px",
  textDecoration: "none",
};

const errorStyle = {
  color: "#ef4444",
  textAlign: "center",
  fontSize: "14px",
};