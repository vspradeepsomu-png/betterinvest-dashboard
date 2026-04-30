import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BetterInvest Dashboard",
  description: "KPIs and revenue overview",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-bg-base font-sans text-slate-100">
        {children}
      </body>
    </html>
  );
}
