import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "YettiQanot",
    template: "%s · YettiQanot",
  },
  description: "Telegram-first taxi: driver and rider experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="layout-inner">
            <Link href="/" className="brand">
              YettiQanot
            </Link>
            <nav className="nav-links" aria-label="Main">
              <Link href="/privacy">Privacy</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="layout-inner">
            <span>© YettiQanot</span>
            <Link href="/privacy">Privacy Policy</Link>
            <span>
              Public URL for stores:{" "}
              <a href="https://[YOUR_DOMAIN]/privacy">https://[YOUR_DOMAIN]/privacy</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
