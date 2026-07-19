"use client";

import "./LoginForm.css";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please fill in both fields.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const mockToken = btoa(
        JSON.stringify({ user: username, iat: Date.now() }),
      );
      document.cookie = `iss_auth_token=${mockToken}; path=/; max-age=86400; SameSite=Lax`;

      router.push("/dashboard");
    }, 600);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field-group">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          placeholder="e.g. astronaut42"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          autoFocus
        />
      </div>

      <div className="field-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="anything works"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="login-btn" disabled={loading}>
        {loading ? (
          <span className="btn-loading">
            <span className="spinner" />
            Authenticating...
          </span>
        ) : (
          "Access Dashboard →"
        )}
      </button>

      
    </form>
  );
}
