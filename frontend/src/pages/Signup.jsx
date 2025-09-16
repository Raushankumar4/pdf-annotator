import React, { useState } from "react";
import api from "../Lib/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  async function submit(e) {
    e.preventDefault();
    const res = await api.post("/auth/signup", { email, password });
    localStorage.setItem("token", res.data.token);
    nav("/");
  }
  return (
    <form onSubmit={submit}>
      <h2>Signup</h2>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
      />
      <button>Signup</button>
    </form>
  );
}
