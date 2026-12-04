import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import "./globals.css";

export const metadata: Metadata = {
  title: "산책메이트",
  description: "동네 산책 친구를 만나는 서비스",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className="antialiased">
      <body className="flex min-h-screen flex-col bg-emerald-50 text-emerald-950">
        <header className="border-b border-emerald-300 bg-white">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-8 py-4">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <Image src="/images/walkmate.png" alt="" width={36} height={36} />
              산책메이트
            </Link>
            <div className="flex flex-wrap items-center gap-4">
              <nav
                aria-label="주 메뉴"
                className="flex flex-wrap items-center gap-6 text-sm font-semibold"
              >
                <Link href="/">홈</Link>
                <Link href="/about">소개</Link>
                <Link href="/guide/start">이용 방법</Link>
                <Link href="/service-area">이용 지역</Link>
                <Link href="/faq">FAQ</Link>
              </nav>
              <Button type="button" variant="default" disabled>
                참여 신청
              </Button>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
          {children}
        </main>
        <footer className="border-t border-emerald-200 bg-white px-6 py-4 text-center text-sm">
          © 산책메이트
        </footer>
      </body>
    </html>
  );
}
