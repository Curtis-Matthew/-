import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Article and Metric Buttons",
  description: "A page for opening article links and plain text metrics from black dot buttons.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
