import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI UX Personas",
  description: "Iteration 0 scaffold",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
