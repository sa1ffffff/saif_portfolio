import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Safar's own typeface, so the site and the app speak in one voice.
const sans = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
// Noto Nastaliq Urdu (SIL OFL 1.1), subset to the letters of سفر and مقصد.
const urdu = localFont({ src: "../assets/fonts/nastaliq-subset.woff2", display: "swap", variable: "--font-urdu" });

const description =
  "Saifullah Waseem builds Safar, a carpooling app for Pakistan, along with Zones Mess Menu and Nana Herbiotics. Computer science at NUST, Islamabad.";

export const metadata: Metadata = {
  metadataBase: new URL("https://saifullahwaseem.dev"),
  title: { default: "Saifullah Waseem", template: "%s · Saifullah Waseem" },
  description,
  authors: [{ name: "Saifullah Waseem", url: "https://saifullahwaseem.dev" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Saifullah Waseem",
    description,
    url: "/",
    siteName: "Saifullah Waseem",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Safar, a carpooling app by Saifullah Waseem" }]
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  icons: { icon: "/favicon.svg" }
};

export const viewport: Viewport = { themeColor: "#f4f4f1", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${urdu.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
