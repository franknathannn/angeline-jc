import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For You, Jc :)",
  description: "A dedicated playlist, three songs, three letters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="grain min-h-screen relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/photos/background-hero.jpg"
          alt=""
          aria-hidden="true"
          className="fixed inset-0 z-0 h-full w-full object-cover"
        />
        <div className="fixed inset-0 z-0 bg-[var(--wine-950)]/25" />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
