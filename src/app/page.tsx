"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // IMPORTANT: Replace this with your actual Spring Boot backend URL
      const backendUrl = "http://localhost:8080/api/auth/login";

      const response = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        // Assuming the backend sends a token or session info upon successful login
        // You might want to handle the response data, e.g., storing a JWT
        console.log("Login successful!");
        // Redirect to a protected page, for example, a dashboard
        router.push("/dashboard");
      } else {
        // Handle login failure
        const errorData = await response.json();
        setError(errorData.message || "Invalid username or password.");
      }
    } catch (error) {
      // Handle network errors or other exceptions
      console.error("An error occurred during login:", error);
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <div className={styles.container}>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Please enter your credentials to log in.</p>
          <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="username" className={styles.label}>
                Username
              </label>
              <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={styles.input}
                  required
                  disabled={isLoading}
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.input}
                  required
                  disabled={isLoading}
              />
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit" className={styles.button} disabled={isLoading}>
              {isLoading ? "Logging In..." : "Login"}
            </button>
          </form>
        </div>
      </div>
  );
}