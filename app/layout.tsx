import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Task Tracker — Assignment 3",
  description: "CSC337 Next.js App Router project deployed on Vercel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
        <header className="border-b border-stone-200 bg-white">
          <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-bold">Task Tracker</Link>
            <div className="flex gap-5 text-sm">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/tasks" className="hover:underline">Tasks</Link>
              <Link href="/about" className="hover:underline">About</Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
          {children}
        </main>

        <footer className="border-t border-stone-200 bg-white py-4 text-center text-sm text-stone-600">
          Mezaab Munir | SP24-BCS-060
        </footer>
      </body>
    </html>
  );
}
