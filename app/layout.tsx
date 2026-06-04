import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Code Challenge Generator",
  description: "Generate realistic coding challenges for interviews. AI-powered challenge creation based on job requirements, tech stack, and difficulty level."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="46d81365-c083-45ad-8d89-cff255ec9a38"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
