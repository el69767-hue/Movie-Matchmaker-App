import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Movie Matchmaker",
  description: "Swipe to find your next favorite movie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-black text-white antialiased overflow-x-hidden`}>
        <Navbar />
        <main className="pt-24 px-4 pb-12 w-full max-w-md mx-auto min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
