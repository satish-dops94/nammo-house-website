import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nammo House of Creations",
  description: "Portfolio website for Nammo House of Creations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
