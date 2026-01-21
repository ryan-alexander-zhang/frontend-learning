import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Module 03 - Production Patterns",
  description: "Production-ready Next.js patterns"
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
