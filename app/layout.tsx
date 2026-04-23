import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vel'Afrika",
  description: "African marketplace connecting makers with international shoppers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
