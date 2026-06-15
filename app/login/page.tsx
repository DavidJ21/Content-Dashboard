"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { isAuthenticated, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/content-planner");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(email, password);
      router.push("/content-planner");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail("demo@example.com");
    setPassword("password123");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, var(--color-surface), var(--color-surface-container-high))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "400px" }}>
        <div className="card-base" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                fontSize: "30px",
                fontWeight: "bold",
                color: "var(--color-text-primary)",
                margin: "0 0 8px 0",
              }}
            >
              Content Dashboard
            </h1>
            <p style={{ color: "var(--color-text-secondary)", margin: 0 }}>
              Sign in to your account to continue
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {error && (
              <div
                style={{
                  background: "color-mix(in srgb, var(--color-error) 20%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--color-error) 30%, transparent)",
                  borderRadius: "8px",
                  padding: "12px",
                  color: "var(--color-error)",
                  fontSize: "14px",
                }}
              >
                {error}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "var(--color-text-primary)",
                }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="input-base"
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "var(--color-text-primary)",
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-base"
                required
              />
              <p style={{ fontSize: "12px", color: "var(--color-text-tertiary)", margin: 0 }}>
                Minimum 8 characters
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary"
              style={{ width: "100%", padding: "10px" }}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div
            style={{
              paddingTop: "16px",
              borderTop: "1px solid color-mix(in srgb, var(--color-border) 15%, transparent)",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                color: "var(--color-text-secondary)",
                marginBottom: "12px",
              }}
            >
              Try the demo account:
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="btn-secondary"
              style={{ width: "100%", padding: "8px" }}
            >
              Fill Demo Credentials
            </button>
            <p
              style={{
                fontSize: "12px",
                color: "var(--color-text-tertiary)",
                textAlign: "center",
                marginTop: "8px",
              }}
            >
              demo@example.com / password123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
