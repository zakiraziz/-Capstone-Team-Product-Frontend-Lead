"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { api, ApiError, isMockApi } from "@/lib/api";
import { setAuthSession } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    if (!email.trim()) {
      setFieldError("Email is required.");
      return;
    }
    if (!password.trim()) {
      setFieldError("Password is required.");
      return;
    }

    setFieldError("");
    setLoading(true);

    try {
      const session =
        mode === "login"
          ? await api.login(email, password)
          : await api.register(email, password);
      setAuthSession(session.user, isMockApi ? session.token : undefined);
      router.push("/projects");
    } catch (error) {
      setSubmitError(
        error instanceof ApiError
          ? error.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <Card
        title={mode === "login" ? "Welcome back" : "Create your account"}
        description={
          mode === "login"
            ? "Sign in to continue to TaskFlow."
            : "Start organizing tasks with your team."
        }
        footer={
          <p className="auth-switch">
            {mode === "login" ? "New to TaskFlow?" : "Already have an account?"}{" "}
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setSubmitError("");
              }}
            >
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </p>
        }
      >
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {submitError && (
            <Alert tone="danger" title="Sign-in failed">
              {submitError}
            </Alert>
          )}
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={fieldError && !email.trim() ? fieldError : undefined}
            placeholder="you@example.com"
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={fieldError && email.trim() && !password.trim() ? fieldError : undefined}
            placeholder="Enter your password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
          />
          <Button type="submit" loading={loading}>
            {mode === "login" ? "Sign in" : "Create account"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
