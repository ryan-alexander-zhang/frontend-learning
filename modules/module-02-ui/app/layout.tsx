import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Module 02 - UI Composition",
  description: "Build UI with shadcn/ui + lucide-react"
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
