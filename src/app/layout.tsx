import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Syne } from "next/font/google";
import { meta } from "@/data";
import { themeInitScript } from "@/lib/themeScript";
import SiteChrome from "@/components/layout/SiteChrome";
import { MotionProvider } from "@/components/ui/Reveal";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });

const title = `${meta.name} — ${meta.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(meta.siteUrl),
  title,
  description: meta.description,
  authors: [{ name: meta.name, url: meta.github }],
  keywords: ["AI", "ML", "Machine Learning", "Data Science", "LLM", "RAG", "Agentic AI", "Python", "Portfolio"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: meta.name, title, description: meta.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: meta.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080b" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7fa" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-on-accent"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="ambient" />
        <div aria-hidden="true" className="scroll-progress" />
        <MotionProvider>
          <SiteChrome />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
