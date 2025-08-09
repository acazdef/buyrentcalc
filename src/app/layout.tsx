import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Buy vs Rent Calculator",
  description: "A clean, realistic Buy vs Rent calculator built with Next.js + Tailwind.",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <div className="min-h-screen">
          <header className="container-px py-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">Buy vs Rent</h1>
                <p className="text-sm text-slate-600">
                  Make a clear decision with 7 inputs and transparent assumptions.
                </p>
              </div>
              <a
                className="btn"
                href="https://github.com/vercel/next.js"
                target="_blank"
                rel="noreferrer"
              >
                Built with Next.js
              </a>
            </div>
          </header>
          <main className="container-px pb-16">{children}</main>
          <footer className="container-px py-8 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Buy vs Rent
          </footer>
        </div>
      </body>
    </html>
  );
}