import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AnyMe AI Studio",
  description: "AnyMe AI anime story generation demo (Next.js prototype).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
