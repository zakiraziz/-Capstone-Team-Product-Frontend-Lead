"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { api } from "@/lib/api";

export function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api.getCurrentUser()
      .then((user) => {
        if (!active) return;
        if (user) setAuthorized(true);
        else router.replace("/login");
      })
      .catch(() => {
        if (active) setError("Could not verify your session.");
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [router]);

  if (checking) {
    return (
      <div className="state-panel" role="status" aria-live="polite">
        <Spinner label="Checking your session" />
        <p>Checking your session...</p>
      </div>
    );
  }
  if (error) {
    return (
      <main className="projects-page">
        <Alert tone="danger" title="Session check failed">{error}</Alert>
        <Button className="auth-retry" onClick={() => window.location.reload()}>
          Try again
        </Button>
      </main>
    );
  }
  if (!authorized) return null;
  return children;
}
