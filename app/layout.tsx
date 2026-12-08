import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arya AI Web Studio — Thoughtful digital experiences",
  description:
    "An independent web design studio creating modern, responsive websites and thoughtful digital experiences for ambitious brands.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
