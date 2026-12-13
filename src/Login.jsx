import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Login({ onSwitch }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
    } catch (err) {
      setError(err.code === "INVALID_CREDENTIALS" ? "Wrong email or password." : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h1>Log in</h1>

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} required />

      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password"
             value={form.password} onChange={update} required />

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={loading}>{loading ? "Logging in…" : "Log in"}</button>
      <p className="switch">New here? <button type="button" className="link" onClick={onSwitch}>Create an account</button></p>
    </form>
  );
}
