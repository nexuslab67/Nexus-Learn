"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { useAuth } from "../hooks/useAuth";
import type { AuthIdentifierMode } from "../types";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { clearError, error, isSubmitting, login } = useAuth();
  const [mode, setMode] = useState<AuthIdentifierMode>("email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedIdentifier = identifier.trim();

    try {
      if (mode === "email") {
        await login({ email: trimmedIdentifier, password });
      } else {
        await login({ phone: trimmedIdentifier, password });
      }

      const requested = searchParams?.get("next");
      router.replace(requested?.startsWith("/") && !requested.startsWith("//") ? requested : "/");
    } catch {
      // useAuth exposes the readable API error for the form.
    }
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-on-surface">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-outline-variant bg-surface-primary p-6 shadow-2xl shadow-black/40">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-secondary-container" />
        <header className="mb-8 text-center">
          <h1 className="font-h2 text-h2 text-white">Welcome Back</h1>
          <p className="mt-2 text-sm font-semibold text-on-primary-container">
            Sign in to continue learning.
          </p>
        </header>

        <div className="mb-6 grid grid-cols-2 rounded-lg border border-outline-variant bg-surface-container-low p-1">
          {(["email", "phone"] as const).map((nextMode) => (
            <button
              className={`rounded-md px-3 py-2 text-sm font-bold transition-colors ${
                mode === nextMode
                  ? "bg-secondary-container text-on-secondary-container"
                  : "text-on-primary-container hover:text-white"
              }`}
              key={nextMode}
              onClick={() => {
                setMode(nextMode);
                setIdentifier("");
                clearError();
              }}
              type="button"
            >
              {nextMode === "email" ? "Email" : "Phone"}
            </button>
          ))}
        </div>

        {error ? (
          <div className="mb-5 rounded-lg border border-error/50 bg-error-container px-4 py-3 text-sm font-semibold text-on-error-container">
            {error}
          </div>
        ) : null}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            autoComplete={mode === "email" ? "email" : "tel"}
            className="border-outline-variant bg-surface-container-low text-on-surface placeholder:text-text-subtle"
            label={mode === "email" ? "Email address" : "Phone number"}
            name="identifier"
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder={mode === "email" ? "cadet@nexus.edu" : "+234..."}
            required
            type={mode === "email" ? "email" : "tel"}
            value={identifier}
          />
          <Input
            autoComplete="current-password"
            className="border-outline-variant bg-surface-container-low text-on-surface placeholder:text-text-subtle"
            label="Password"
            endAdornment={
              <button aria-label={showPassword ? "Hide password" : "Show password"} className="rounded p-1 text-text-muted hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary" onClick={() => setShowPassword((visible) => !visible)} type="button">
                <span aria-hidden="true" className="material-symbols-outlined text-xl">{showPassword ? "visibility_off" : "visibility"}</span>
              </button>
            }
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
            type={showPassword ? "text" : "password"}
            value={password}
          />
          <Button className="w-full" isLoading={isSubmitting} type="submit">
            {isSubmitting ? "Signing in" : "Sign in"}
          </Button>
        </form>

        <footer className="mt-8 text-center text-sm text-on-primary-container">
          New to Nexus Learn?{" "}
          <Link className="font-bold text-secondary-container" href="/signup">
            Create an account
          </Link>
          <span className="mt-3 block text-text-muted">
            Want early updates? <Link className="font-semibold text-secondary-container" href="/waitlist">Join our waitlist</Link>
          </span>
        </footer>
      </div>
    </section>
  );
}
