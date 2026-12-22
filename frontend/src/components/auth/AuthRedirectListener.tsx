"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function AuthRedirectListener() {
  const router = useRouter();

  useEffect(() => {
    const handleUnauthorized = () => router.replace("/login");
    window.addEventListener("taskflow:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("taskflow:unauthorized", handleUnauthorized);
  }, [router]);

  return null;
}
