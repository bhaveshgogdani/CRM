import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mover CRM",
  description: "CRM system for managing clients and orders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
