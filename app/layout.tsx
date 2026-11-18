// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CursorGlow from "./components/CursorGlow";
import "./globals.css";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import ScrollProgressBar from "./components/ScrollProgressBar";
import WelcomeScreen from "./components/WelcomeScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: "./logo.svg",
  title: "Shivam Maurya",
  description: "Shivam Maurya's Portfolio Website. That website designed by the 'LOK'",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-(--bg) text-white antialiased selection:bg-white/20">
        <WelcomeScreen>
          <SmoothScrollProvider>
            {/* Background Adaptive Cursor Glow */}
            <CursorGlow />

            {/* Main App Content */}
            <main className="relative z-10">
              <ScrollProgressBar/>
              {children}
            </main>
          </SmoothScrollProvider>
        </WelcomeScreen>
      </body>
    </html>
  );
}
