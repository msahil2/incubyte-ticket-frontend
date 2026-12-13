import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Register({ onSwitch }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // Client-side checks mirror the API rules
    if (form.name.trim().length < 2 || form.name.trim().length > 80)
      return setError("Name must be 2–80 characters.");
    if (form.password.length < 8)
      return setError("Password must be at least 8 characters.");

    setLoading(true);
    try {
      await register({ ...form, name: form.name.trim(), email: form.email.trim() });
    } catch (err) {
      setError(
        err.code === "EMAIL_TAKEN"
          ? "An account with this email already exists. Try logging in."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h1>Create your account</h1>

      <label htmlFor="name">Name</label>
      <input id="name" name="name" autoComplete="name" value={form.name} onChange={update} required />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} required />

      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="new-password"
             minLength={8} value={form.password} onChange={update} required />
      <small>At least 8 characters</small>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
      <p className="switch">Already registered? <button type="button" className="link" onClick={onSwitch}>Log in</button></p>
    </form>
  );
}
