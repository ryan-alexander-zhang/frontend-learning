import type { ReactNode } from "react";
import "./globals.css";

// Metadata is used by Next.js to set <title> and other head tags.
export const metadata = {
  title: "Module 01 - Basics",
  description: "Learn Next.js + TypeScript + Tailwind basics"
};

type RootLayoutProps = {
  children: ReactNode;
};

// Root layout wraps every page in the App Router.
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
