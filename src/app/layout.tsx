import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
// Self-hosted fonts: bundled with the app instead of fetched from Google.
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";

const site = getSiteUrl();

/**
 * Site-wide metadata. Page-specific pages set only their own `title` and
 * `description` and inherit the rest (open graph, twitter, icons…).
 *
 * `metadataBase` lets Next build absolute URLs for the social-share image
 * and the manifest, so links look right when the page is shared on social.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Borrow Buddy · Borrow more. Buy less. Share better.",
    template: "%s · Borrow Buddy",
  },
  description:
    "Borrow the things you need from people nearby, and lend the things you rarely use.",
  applicationName: "Borrow Buddy",
  keywords: [
    "borrow",
    "lending",
    "sharing economy",
    "community",
    "Joensuu",
    "neighbours",
    "sustainability",
  ],
  authors: [{ name: "Borrow Buddy" }],
  openGraph: {
    type: "website",
    siteName: "Borrow Buddy",
    title: "Borrow Buddy · Borrow more. Buy less. Share better.",
    description:
      "A community borrowing and lending platform. List things you rarely use and borrow what you need from people nearby.",
    url: site,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "Borrow Buddy · Borrow more. Buy less. Share better.",
    description:
      "A community borrowing and lending platform. List things you rarely use and borrow what you need from people nearby.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#174B3A",
};

/**
 * The root layout wraps every page in the app.
 * Shared navigation and footer are added per section in Phase 2.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <Toaster position="bottom-center" richColors closeButton />
      </body>
    </html>
  );
}
