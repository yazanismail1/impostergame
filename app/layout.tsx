import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clinical Psychology Interview Trainer",
  description:
    "Adaptive flashcard trainer for a Clinical Psychology MS interview — spaced repetition, weak-spot targeting, and HR/technical/academic prep.",
};

export const viewport: Viewport = {
  themeColor: "#0f1226",
  width: "device-width",
  initialScale: 1,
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
