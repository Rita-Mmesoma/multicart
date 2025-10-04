import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/myComponents/Header";
import Footer from "@/components/myComponents/Footer";

export const metadata: Metadata = {
  title: {
    template: "%s - Multicart online store",
    default: "Multicart online store",
  },
  description: "Multicart online store, your one-stop shop for everything!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-ubuntu antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
