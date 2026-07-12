"use client";

import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { useLogout } from "@/src/features/auth/hooks/useLogout";

function getInitials(name?: string) {
  if (!name?.trim()) {
    return "NL";
  }

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatRole(role?: string) {
  if (!role) {
    return "Learner";
  }

  return role
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

function FieldRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 p-4">
      <p className="font-label-sm text-label-sm text-on-surface-variant">
        {label}
      </p>
      <p className="mt-2 break-words text-body-lg font-semibold text-primary">
        {value || "Not provided"}
      </p>
    </div>
  );
}

export default function ProfilePage() {
  const logout = useLogout();
  const { isInitializing, user } = useAuth();
  const xp = user?.xp ?? 0;
  const elo = user?.elo ?? 1000;

  if (isInitializing) {
    return (
      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 md:px-8">
        <Card>
          <LoadingState message="Loading your profile..." />
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Account
        </span>
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-secondary/30 bg-primary-container text-h2 font-h2 text-white shadow-[0_0_24px_rgba(0,227,253,0.18)]">
            {getInitials(user?.name)}
          </div>
          <div>
            <h1 className="font-h1 text-h1 text-primary">
              {user?.name ?? "Profile unavailable"}
            </h1>
            <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
              {user
                ? "This read-only profile uses the authenticated session saved on this device."
                : "No stored profile was found in this browser. Sign in again to restore your account summary."}
            </p>
          </div>
        </div>
      </header>

      {user ? (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-outline-variant/70 bg-surface-primary/95">
              <span className="font-label-sm text-label-sm text-secondary">
                XP
              </span>
              <p className="mt-3 font-h2 text-h2 text-primary">{xp}</p>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Stored account experience.
              </p>
            </Card>
            <Card className="border-outline-variant/70 bg-surface-primary/95">
              <span className="font-label-sm text-label-sm text-secondary">
                Arena ELO
              </span>
              <p className="mt-3 font-h2 text-h2 text-primary">{elo}</p>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Stored Arena rating.
              </p>
            </Card>
            <Card className="border-outline-variant/70 bg-surface-primary/95">
              <span className="font-label-sm text-label-sm text-secondary">
                Role
              </span>
              <p className="mt-3 font-h2 text-h2 text-primary">
                {formatRole(user.role)}
              </p>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Account access label.
              </p>
            </Card>
          </div>

          <Card>
            <h2 className="font-h3 text-h3 text-primary">Profile details</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FieldRow label="Name" value={user.name} />
              <FieldRow label="Email" value={user.email} />
              <FieldRow label="Phone" value={user.phone} />
              <FieldRow label="User ID" value={user.id} />
            </div>
          </Card>
          <Card className="border-error/30">
            <h2 className="font-h3 text-h3 text-primary">Account session</h2>
            <p className="mt-2 text-body-md text-on-surface-variant">
              Sign out of Nexus Learn on this device.
            </p>
            <Button className="mt-4" onClick={logout} variant="danger">
              <span aria-hidden="true" className="material-symbols-outlined">logout</span>
              Log out
            </Button>
          </Card>
        </>
      ) : (
        <Card className="border-dashed">
          <h2 className="font-h3 text-h3 text-primary">Signed-out state</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Profile editing is not enabled in pre-release. The migrated profile
            page only displays session data after login or signup.
          </p>
          <Link className="mt-4 inline-flex" href="/login">
            <Button>Sign in</Button>
          </Link>
        </Card>
      )}

      <Card>
        <h2 className="font-h3 text-h3 text-primary">Continue learning</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/", label: "Dashboard", icon: "dashboard" },
            { href: "/analytics", label: "Analytics", icon: "insights" },
            { href: "/flashcards", label: "Flashcards", icon: "style" },
            { href: "/arena", label: "Arena", icon: "sports_esports" },
          ].map((item) => (
            <Link
              className="flex min-h-14 items-center gap-3 rounded-lg border border-outline-variant/70 bg-surface-container-lowest/80 px-4 py-3 text-primary transition-colors hover:border-secondary/50 hover:bg-surface-container-low hover:text-secondary"
              href={item.href}
              key={item.href}
            >
              <span aria-hidden="true" className="material-symbols-outlined">
                {item.icon}
              </span>
              <span className="font-button text-button">{item.label}</span>
            </Link>
          ))}
        </div>
      </Card>
    </section>
  );
}
