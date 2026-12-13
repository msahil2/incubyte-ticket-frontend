import { useState } from "react";
import { AuthProvider, useAuth } from "./AuthContext";
import Login from "./Login";
import Register from "./Register";
import "./styles.css";

function Home() {
  const { user, logout } = useAuth();
  return (
    <div className="card">
      <h1>Hi, {user.name}</h1>
      <p>{user.email} · role: {user.role}</p>
      <button onClick={logout}>Log out</button>
    </div>
  );
}

function Screen() {
  const { isLoggedIn } = useAuth();
  const [mode, setMode] = useState("login");

  if (isLoggedIn) return <Home />;
  return mode === "login"
    ? <Login onSwitch={() => setMode("register")} />
    : <Register onSwitch={() => setMode("login")} />;
}

export default function App() {
  return (
    <AuthProvider>
      <main><Screen /></main>
    </AuthProvider>
  );
}
