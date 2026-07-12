"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { hasStoredAuthSession } from "@/src/lib/api/auth";
import { BackToDashboard } from "@/src/components/BackToDashboard";
import { useLogout } from "@/src/features/auth/hooks/useLogout";

const navItems = [
  { href: "/", label: "Dashboard", icon: "dashboard" },
  { href: "/explore", label: "Explore", icon: "explore" },
  { href: "/library", label: "Library", icon: "library_books" },
  { href: "/flashcards", label: "Flashcards", icon: "style" },
  { href: "/assessment", label: "Assessment", icon: "quiz" },
  { href: "/analytics", label: "Performance", icon: "insights" },
  { href: "/profile", label: "Profile", icon: "person" },
];

const hiddenShellPrefixes = ["/battle", "/arena", "/cbt", "/login", "/signup", "/waitlist"];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const isAuthRoute = pathname === "/login" || pathname === "/signup";
  const isPublic = isAuthRoute || pathname === "/waitlist";
  const [authChecked, setAuthChecked] = useState(false);
  const hideNavigation = hiddenShellPrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );

  useEffect(() => {
    const authenticated = hasStoredAuthSession();
    if (!authenticated && !isPublic) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    if (authenticated && isAuthRoute) router.replace("/");
    else setAuthChecked(true);
  }, [isAuthRoute, isPublic, pathname, router]);

  if (!authChecked) return <main className="min-h-screen bg-background" aria-label="Checking session" />;

  if (hideNavigation) {
    const showDashboardButton = pathname === "/arena" || pathname === "/cbt";
    return (
      <>
        {showDashboardButton ? (
          <BackToDashboard className="fixed left-4 top-4 z-[80]" />
        ) : null}
        <main className="flex min-h-screen min-w-0 flex-1 flex-col">{children}</main>
      </>
    );
  }

  return (
    <>
      <div className="flex min-h-screen w-full min-w-0">
        <SidebarNavigation pathname={pathname} />
        <div className="flex min-w-0 flex-1 flex-col transition-[width] duration-200">
          <main className="flex min-h-screen min-w-0 flex-1 flex-col">{children}</main>
          <Footer />
        </div>
      </div>
      <MobileNavigation pathname={pathname} />
    </>
  );
}

function SidebarNavigation({ pathname }: { pathname: string }) {
  const logout = useLogout();
  const [expanded, setExpanded] = useState(true);
  useEffect(() => setExpanded(window.localStorage.getItem("nexus_sidebar_expanded") !== "false"), []);
  function updateExpanded(value: boolean) { setExpanded(value); window.localStorage.setItem("nexus_sidebar_expanded", String(value)); }
  return (
    <aside
      id="main-navigation"
      className={`sticky top-0 z-50 hidden h-screen shrink-0 flex-col overflow-hidden border-r border-outline-variant/70 bg-surface-container-low/95 text-on-surface shadow-2xl shadow-black/30 backdrop-blur-md transition-[width] duration-200 md:flex ${expanded ? "w-64" : "w-20"}`}
    >
      <div className="flex h-20 items-center px-6">
        <button aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"} className="group/logo relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary-container shadow-[0_0_18px_rgba(0,227,253,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary" onClick={() => updateExpanded(!expanded)} type="button">
          <span
            className="material-symbols-outlined text-on-secondary-container transition-opacity group-hover/logo:opacity-0 group-focus-visible/logo:opacity-0"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            school
          </span>
          <span className="material-symbols-outlined absolute inset-0 flex items-center justify-center text-on-secondary-container opacity-0 transition-opacity group-hover/logo:opacity-100 group-focus-visible/logo:opacity-100">
            {expanded ? "left_panel_close" : "left_panel_open"}
          </span>
        </button>
        <span className={`ml-4 whitespace-nowrap font-h3 text-h3 transition-opacity ${expanded ? "opacity-100" : "opacity-0"}`}>
          Nexus Learn
        </span>
      </div>
      <nav className="mt-8 flex-1 space-y-4 px-4">
        {navItems.map((item) => {
          const active = isActivePath(pathname, item.href);

          return (
            <Link
              className={`group/item flex items-center rounded-xl p-3 transition-all ${
                active
                  ? "bg-secondary-container text-on-secondary-container shadow-sm shadow-secondary/30"
                  : "text-text-muted hover:bg-surface-container hover:text-on-surface"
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
              <span className={`ml-4 whitespace-nowrap font-body-md transition-opacity ${expanded ? "opacity-100" : "opacity-0"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
        <Link
          className="group/item flex items-center rounded-xl p-3 text-text-muted transition-all hover:bg-surface-container hover:text-on-surface"
          href="/forum"
        >
          <span className="material-symbols-outlined shrink-0">forum</span>
          <span className={`ml-4 whitespace-nowrap font-body-md transition-opacity ${expanded ? "opacity-100" : "opacity-0"}`}>
            Community soon
          </span>
        </Link>
      </nav>
      <div className="mb-4 border-t border-outline-variant/70 p-4">
        <Link
          className="flex items-center rounded-xl p-3 text-text-muted transition-all hover:bg-surface-container hover:text-on-surface"
          href="/settings"
        >
          <span className="material-symbols-outlined shrink-0">settings</span>
          <span className={`ml-4 whitespace-nowrap font-body-md transition-opacity ${expanded ? "opacity-100" : "opacity-0"}`}>
            Settings
          </span>
        </Link>
        <button
          aria-label="Log out"
          className="mt-1 flex w-full items-center rounded-xl p-3 text-text-muted transition-all hover:bg-error-container hover:text-on-error-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
          onClick={logout}
          title="Log out"
          type="button"
        >
          <span aria-hidden="true" className="material-symbols-outlined shrink-0">logout</span>
          <span className={`ml-4 whitespace-nowrap font-body-md transition-opacity ${expanded ? "opacity-100" : "opacity-0"}`}>
            Log out
          </span>
        </button>
      </div>
    </aside>
  );
}

function Footer() {
  return (
    <footer className="mt-auto border-t border-outline-variant/70 bg-surface-container-low/95 max-md:pb-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-md px-lg py-xl md:flex-row">
        <div className="flex flex-col items-center gap-xs md:items-start">
          <span className="font-h3 text-h3 text-primary">Nexus Learn</span>
          <p className="font-body-md text-body-md text-text-muted">
            © 2026 Nexus Learn. Empowering scholarly innovation.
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
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => { function close(event: KeyboardEvent) { if (event.key === "Escape") setOpen(false); } window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, []);
  return (
    <><nav
      id="mobile-navigation"
      className="fixed bottom-0 left-0 right-0 z-[60] flex h-16 items-center justify-around border-t border-outline-variant/70 bg-surface-primary/95 px-4 shadow-[0_-16px_35px_rgba(0,0,0,0.35)] backdrop-blur-md md:hidden"
    >
      {navItems.filter((item) => ["/", "/explore", "/library", "/analytics"].includes(item.href)).map((item) => {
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
            <span className="text-[10px] font-semibold uppercase">{item.label}</span>
          </Link>
        );
      })}
    </nav><div className="fixed bottom-[calc(3.5rem+env(safe-area-inset-bottom))] left-1/2 z-[70] -translate-x-1/2 md:hidden" ref={menuRef}>
      {open ? <div className="mb-3 grid min-w-44 gap-1 rounded-xl border border-outline-variant bg-surface-container-lowest p-2 shadow-2xl">{[{href:"/arena",label:"Arena",icon:"sports_esports"},{href:"/flashcards",label:"Flashcards",icon:"style"},{href:"/cbt",label:"CBT",icon:"quiz"}].map((item)=><Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-primary hover:bg-surface-container focus-visible:ring-2 focus-visible:ring-secondary" href={item.href} key={item.href} onClick={()=>setOpen(false)}><span className="material-symbols-outlined">{item.icon}</span>{item.label}</Link>)}</div> : null}
      <button aria-expanded={open} aria-label={open ? "Close quick actions" : "Open quick actions"} className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-background bg-secondary-container text-on-secondary-container shadow-xl transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-secondary" onClick={()=>setOpen((value)=>!value)} type="button"><span className="material-symbols-outlined">{open ? "close" : "menu"}</span></button>
    </div>{open ? <button aria-label="Close quick actions" className="fixed inset-0 z-[65] md:hidden" onClick={()=>setOpen(false)} type="button" /> : null}</>
  );
}
