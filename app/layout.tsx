import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeType — Gamified Typing Practice with Real Code",
  description: "Practice typing real GitHub code, earn points, climb leaderboards, and track coding-specific skills like bracket accuracy and variable naming speed."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5341fdf8-4949-43c1-8f32-44d22dcdbc86"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
