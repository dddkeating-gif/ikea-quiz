import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IKEA Name Quiz — Can You Name That Product?",
  description:
    "Test your IKEA knowledge! See a photo of a real IKEA product and pick the correct name from 4 options. 10 questions per round. How well do you know your BILLY from your KALLAX?",
  openGraph: {
    title: "IKEA Name Quiz",
    description: "Can you identify IKEA's most iconic products from a single photo? Take the quiz!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
