import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TipJar - Frontend",
  description: "Full-stack application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
