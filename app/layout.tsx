import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/ui/navbar";
import Footer from "@/app/components/ui/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PL자산관리연구소",
  description: "CEO 및 전문직을 위한 VIP 자산관리 및 투자 솔루션",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${inter.className} bg-deep-navy`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
