"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { useAuth } from "../hooks/useAuth";
import type { AuthIdentifierMode } from "../types";

export function SignupForm() {
  const router = useRouter();
  const { clearError, error, isSubmitting, signup } = useAuth();
  const [mode, setMode] = useState<AuthIdentifierMode>("email");
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedIdentifier = identifier.trim();

    if (!trimmedIdentifier) {
      setFormError(
        mode === "email"
          ? "Please enter an email address."
          : "Please enter a phone number.",
      );
      return;
    }

    try {
      if (mode === "email") {
        await signup({ name: trimmedName, email: trimmedIdentifier, password });
      } else {
        await signup({ name: trimmedName, phone: trimmedIdentifier, password });
      }

      router.push("/");
    } catch {
      // useAuth exposes the readable API error for the form.
    }
  }

  const visibleError = formError ?? error;

  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-on-surface">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-outline-variant bg-surface-primary p-6 shadow-2xl shadow-black/40">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-secondary-container" />
        <header className="mb-8 text-center">
          <h1 className="font-h2 text-h2 text-white">Create Account</h1>
          <p className="mt-2 text-sm font-semibold text-on-primary-container">
            Register your Nexus Learn profile.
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
                setFormError(null);
                clearError();
              }}
              type="button"
            >
              {nextMode === "email" ? "Email" : "Phone"}
            </button>
          ))}
        </div>

        {visibleError ? (
          <div className="mb-5 rounded-lg border border-error/50 bg-error-container px-4 py-3 text-sm font-semibold text-on-error-container">
            {visibleError}
          </div>
        ) : null}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <Input
            autoComplete="name"
            className="border-outline-variant bg-surface-container-low text-on-surface placeholder:text-text-subtle"
            label="Full name"
            name="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Ada Okafor"
            required
            value={name}
          />
          <Input
            autoComplete={mode === "email" ? "email" : "tel"}
            className="border-outline-variant bg-surface-container-low text-on-surface placeholder:text-text-subtle"
            label={mode === "email" ? "Email address" : "Phone number"}
            name="identifier"
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder={mode === "email" ? "ada@nexus.edu" : "+234..."}
            required
            type={mode === "email" ? "email" : "tel"}
            value={identifier}
          />
          <Input
            autoComplete="new-password"
            className="border-outline-variant bg-surface-container-low text-on-surface placeholder:text-text-subtle"
            label="Password"
            minLength={8}
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Create a password"
            required
            type="password"
            value={password}
          />
          <Button className="w-full" isLoading={isSubmitting} type="submit">
            {isSubmitting ? "Creating account" : "Create account"}
          </Button>
        </form>

        <footer className="mt-8 text-center text-sm text-on-primary-container">
          Already have an account?{" "}
          <Link className="font-bold text-secondary-container" href="/login">
            Sign in
          </Link>
        </footer>
      </div>
    </section>
  );
}
