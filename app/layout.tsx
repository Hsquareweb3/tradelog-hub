import type { Metadata } from "next";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradeLog Hub - Crypto Trade Journal",
  description: "Personal crypto trade journal and performance dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground">
        <Sidebar />
        <Header />
        <main className="ml-64 pt-24">{children}</main>
      </body>
    </html>
  );
}