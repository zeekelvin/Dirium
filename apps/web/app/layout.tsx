import type { Metadata } from "next";
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dirium | Heavy Equipment, Parts, and Loads",
  description: "Africa-first marketplace for equipment rentals, spare parts, and logistics."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
