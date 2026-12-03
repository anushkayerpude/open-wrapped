import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/700-italic.css";
import "@fontsource/archivo/900-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "open wrapped",
  description: "One Wrapped for everything you listen to.",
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
