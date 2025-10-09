import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Popzilla | Real Fruit Popsicles & Desserts",
  description:
    "Popzilla brings you nostalgic flavours with real fruit popsicles, gelatos, thickshakes, brownies, cookies, coffee, and dessert bowls. Made with pure, trusted ingredients and no added chemicals – a fruity memory for every age.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        style={{
          backgroundImage: 'url(/background-img.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
          minWidth:'full',
          filter:"blur(0px)",
          // opacity:"100%"
        }}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}