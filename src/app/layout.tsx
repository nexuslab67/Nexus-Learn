import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { SocketProvider } from "@/src/lib/socket/SocketProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus Learn",
  description: "Next.js migration scaffold for Nexus Learn.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link rel="shortcut icon" href="/src/app/favicon.ico" type="image/x-icon" />
      </head>
      <body className="overflow-x-hidden bg-background font-body-md text-text-main selection:bg-secondary-container selection:text-on-secondary-container">
        <SocketProvider>
          <AppShell>{children}</AppShell>
        </SocketProvider>
      </body>
    </html>
  );
}
