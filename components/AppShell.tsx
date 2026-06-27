"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: "dashboard" },
  { href: "/explore", label: "Explore", icon: "explore" },
  { href: "/library", label: "Library", icon: "library_books" },
  { href: "/analytics", label: "Performance", icon: "insights" },
  { href: "/assessment", label: "Assessments", icon: "quiz" },
];

const hiddenShellPrefixes = ["/battle", "/cbt", "/login", "/signup"];

function isActivePath(pathname: string, href: string) {
  if (href === "/assessment") {
    return pathname === "/assessment" || pathname === "/battle" || pathname === "/cbt";
  }

  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const hideNavigation = hiddenShellPrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );

  return (
    <>
      {!hideNavigation ? <SidebarNavigation pathname={pathname} /> : null}
      <main
        className={`flex min-h-screen flex-1 flex-col ${
          hideNavigation ? "" : "md:ml-20"
        }`}
      >
        {children}
      </main>
      {!hideNavigation ? <Footer /> : null}
      {!hideNavigation ? <MobileNavigation pathname={pathname} /> : null}
    </>
  );
}

function SidebarNavigation({ pathname }: { pathname: string }) {
  return (
    <aside
      id="main-navigation"
      className="group fixed inset-y-0 z-50 hidden w-20 flex-col overflow-hidden border-r border-outline-variant/10 bg-primary-container text-white transition-all duration-300 ease-in-out hover:w-64 md:flex"
    >
      <div className="flex h-20 items-center px-6">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary-container">
          <span
            className="material-symbols-outlined text-primary-container"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            school
          </span>
        </div>
        <span className="ml-4 whitespace-nowrap font-h3 text-h3 opacity-0 transition-opacity group-hover:opacity-100">
          Student Hub
        </span>
      </div>
      <nav className="mt-8 flex-1 space-y-4 px-4">
        {navItems.map((item) => {
          const active = isActivePath(pathname, item.href);

          return (
            <Link
              className={`group/item flex items-center rounded-xl p-3 transition-all ${
                active
                  ? "bg-secondary-container text-primary-container shadow-sm shadow-secondary/20"
                  : "text-on-primary-container hover:bg-white/5"
              }`}
              href={item.href}
              key={item.href}
            >
              <span
                className="material-symbols-outlined shrink-0"
                style={{ fontVariationSettings: active ? '"FILL" 1' : '"FILL" 0' }}
              >
                {item.icon}
              </span>
              <span className="ml-4 whitespace-nowrap font-body-md opacity-0 transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </Link>
          );
        })}
        <Link
          className="group/item flex items-center rounded-xl p-3 text-on-primary-container transition-all hover:bg-white/5"
          href="/forum"
        >
          <span className="material-symbols-outlined shrink-0">forum</span>
          <span className="ml-4 whitespace-nowrap font-body-md opacity-0 transition-opacity group-hover:opacity-100">
            Forum
          </span>
        </Link>
      </nav>
      <div className="mb-4 border-t border-white/10 p-4">
        <Link
          className="flex items-center rounded-xl p-3 text-on-primary-container transition-all hover:bg-white/5"
          href="/settings"
        >
          <span className="material-symbols-outlined shrink-0">settings</span>
          <span className="ml-4 whitespace-nowrap font-body-md opacity-0 transition-opacity group-hover:opacity-100">
            Settings
          </span>
        </Link>
      </div>
    </aside>
  );
}

function Footer() {
  return (
    <footer className="mt-auto border-t border-outline-variant bg-surface-container-low max-md:pb-16 md:ml-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-md px-lg py-xl md:flex-row">
        <div className="flex flex-col items-center gap-xs md:items-start">
          <span className="font-h3 text-h3 text-primary">Student Hub</span>
          <p className="font-body-md text-body-md text-on-tertiary-container">
            © 2024 Student Hub. Empowering scholarly innovation.
          </p>
        </div>
        <div className="flex gap-lg">
          <Link
            className="font-body-md text-on-surface-variant transition-colors hover:text-secondary"
            href="/privacy"
          >
            Privacy Policy
          </Link>
          <Link
            className="font-body-md text-on-surface-variant transition-colors hover:text-secondary"
            href="/terms"
          >
            Terms of Service
          </Link>
          <Link
            className="font-body-md text-on-surface-variant transition-colors hover:text-secondary"
            href="/contact"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  return (
    <nav
      id="mobile-navigation"
      className="fixed bottom-0 left-0 right-0 z-[60] flex h-16 items-center justify-around border-t border-outline-variant/30 bg-surface-primary px-4 shadow-[0_-4px_10px_rgba(0,33,71,0.05)] backdrop-blur-md md:hidden"
    >
      {navItems.slice(0, 4).map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <Link
            className={`flex flex-col items-center gap-1 ${
              active ? "text-secondary" : "text-text-muted"
            }`}
            href={item.href}
            key={item.href}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: active ? '"FILL" 1' : '"FILL" 0' }}
            >
              {item.icon}
            </span>
            <span className="text-[10px] font-bold uppercase">{item.label}</span>
          </Link>
        );
      })}
      <Link className="flex flex-col items-center gap-1 text-text-muted" href="/profile">
        <span className="material-symbols-outlined">person</span>
        <span className="text-[10px] font-bold uppercase">Profile</span>
      </Link>
    </nav>
  );
}
