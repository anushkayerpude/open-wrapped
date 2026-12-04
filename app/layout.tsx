import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/800-italic.css";
import "@fontsource/archivo/600-italic.css";
import "@fontsource/archivo/900-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "open wrapped — One Wrapped for everything you listen to",
  description:
    "An open-source, privacy-first web app that merges listening history from Spotify, Apple Music, YouTube Music, and more into one unified Wrapped.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
