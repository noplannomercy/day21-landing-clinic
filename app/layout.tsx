import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "김정률 모발이식센터 | 자연스러운 헤어라인, 안정적인 생착률",
  description: "김정률 책임원장이 직접 진행하는 1:1 맞춤형 모발이식. 상담부터 수술, 사후관리까지 원장이 직접 책임집니다.",
  keywords: ["모발이식", "헤어라인", "탈모치료", "강남모발이식", "김정률"],
  openGraph: {
    title: "김정률 모발이식센터",
    description: "자연스러운 헤어라인, 안정적인 생착률",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
